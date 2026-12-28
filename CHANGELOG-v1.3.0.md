# Queen In Nature — v1.3.0 Functional Platform Foundations

## Implemented in this release
- Added a client-side site search page and generated static search index covering the nine existing destinations.
- Added search access to the primary navigation.
- Added an SVG brand favicon.
- Added canonical URLs and Open Graph URL metadata using the existing GitHub Pages address; no unpurchased custom domain is configured.
- Added baseline Person schema to the homepage and WebPage schema to the other destinations.
- Added `sitemap.xml` and `robots.txt`.
- Preserved the static HTML/CSS/Vanilla JavaScript deployment model.

## Important limitations
- Search is a client-side full-page text index, not a CMS search service or server-side search engine.
- Structured data is baseline only and must be reviewed for factual accuracy and validated before production acceptance.
- No form endpoint, email-routing provider, newsletter platform, analytics account, PWA manifest or service worker has been configured.
- The contact form remains a mailto hand-off with a provisional recipient requiring confirmation.
- No custom-domain canonical URL is used because the domain is not confirmed as purchased/configured.

## QA status
Source/package checks are not a substitute for browser, mobile, accessibility, performance, SEO and structured-data validation. These remain release acceptance tasks.
