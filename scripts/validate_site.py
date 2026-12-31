#!/usr/bin/env python3
"""Dependency-free source checks for Queen In Nature static site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ERRORS = []

class RefParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for key in ("href", "src", "poster"):
            if attrs.get(key):
                self.refs.append((key, attrs[key]))
        if attrs.get("srcset"):
            for part in attrs["srcset"].split(","):
                candidate = part.strip().split()
                if candidate:
                    self.refs.append(("srcset", candidate[0]))

html_files = sorted(ROOT.glob("*.html"))
if not html_files:
    ERRORS.append("No root HTML documents found")

for page in html_files:
    parser = RefParser()
    try:
        parser.feed(page.read_text(encoding="utf-8"))
    except Exception as exc:
        ERRORS.append(f"{page.name}: HTML parse error: {exc}")
        continue
    for attr, ref in parser.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc or ref.startswith(("#", "mailto:", "tel:", "data:", "javascript:")):
            continue
        if not url.path:
            continue
        target = (page.parent / url.path).resolve()
        try:
            target.relative_to(ROOT.resolve())
        except ValueError:
            ERRORS.append(f"{page.name}: reference escapes root: {ref}")
            continue
        if not target.exists():
            ERRORS.append(f"{page.name}: missing {attr}: {ref}")

json_files = list(ROOT.glob("*.json"))
json_files += list((ROOT / "assets/js").glob("*.json"))
json_files += list((ROOT / "content").glob("*.json"))
for path in json_files:
    try:
        json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        ERRORS.append(f"{path.relative_to(ROOT)}: invalid JSON: {exc}")

manifest = ROOT / "manifest.webmanifest"
if manifest.exists():
    try:
        json.loads(manifest.read_text(encoding="utf-8"))
    except Exception as exc:
        ERRORS.append(f"manifest.webmanifest: invalid JSON: {exc}")

sitemap = ROOT / "sitemap.xml"
if sitemap.exists():
    try:
        root = ET.parse(sitemap).getroot()
        if not root.tag.endswith("urlset"):
            ERRORS.append("sitemap.xml: root is not urlset")
    except Exception as exc:
        ERRORS.append(f"sitemap.xml: invalid XML: {exc}")


# Production safety regressions: fail-closed forms, URL allowlists and PWA cache.
for page in html_files:
    source = page.read_text(encoding="utf-8")
    if 'data-contact-form' in source:
        import re
        forms = re.findall(r'<form\b[^>]*data-contact-form[^>]*>', source, flags=re.I)
        for form in forms:
            if 'method="post"' not in form.lower():
                ERRORS.append(f"{page.name}: contact form must use POST to prevent query-string exposure")
        if not re.search(r"""<button\b(?=[^>]*type=["']submit["'])(?=[^>]*\bdisabled\b)[^>]*>""", source, flags=re.I):
            ERRORS.append(f"{page.name}: contact form submit control must be disabled until provider configuration")

    for match in re.finditer(r"""<script\b[^>]*type=["']application/ld\+json["'][^>]*>(.*?)</script>""", source, flags=re.I | re.S):
        try:
            json.loads(match.group(1))
        except Exception as exc:
            ERRORS.append(f"{page.name}: invalid JSON-LD: {exc}")

sw = ROOT / "service-worker.js"
if sw.exists():
    source = sw.read_text(encoding="utf-8")
    cache_version = re.search(r'const CACHE_NAME = `\$\{CACHE_PREFIX\}(v\d+\.\d+\.\d+)`;', source)
    if not cache_version:
        ERRORS.append("service-worker.js: explicit semantic cache version is missing")
    for image in ("Queen001.webp", "Queen002.webp", "Queen003.webp", "Queen004.webp", "Queen006.webp", "Smiling-Queen.webp", "Queen-Laughing Woman-in-Navy-Hoodie.jpg"):
        if image not in source:
            ERRORS.append(f"service-worker.js: approved portrait not precached: {image}")

search_script = ROOT / "assets/js/search.js"
if search_script.exists() and "function safeInternalUrl" not in search_script.read_text(encoding="utf-8"):
    ERRORS.append("assets/js/search.js: internal search URL validation is missing")
editorial_script = ROOT / "assets/js/editorial.js"
if editorial_script.exists() and "const safeHref" not in editorial_script.read_text(encoding="utf-8"):
    ERRORS.append("assets/js/editorial.js: editorial URL validation is missing")

if ERRORS:
    print("\n".join("FAIL: " + error for error in ERRORS))
    sys.exit(1)

print(f"PASS: {len(html_files)} HTML documents; local references, JSON, manifest and sitemap checks passed.")
