#!/usr/bin/env python3
"""Dependency-free source checks for Queen In Nature static site."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json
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

if ERRORS:
    print("\n".join("FAIL: " + error for error in ERRORS))
    sys.exit(1)

print(f"PASS: {len(html_files)} HTML documents; local references, JSON, manifest and sitemap checks passed.")
