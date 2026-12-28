# v1.6.0 — Technical SEO & Discovery Notes

## Changes
- Normalised homepage canonical URL to the project root (`/QueenInNature/`) instead of `/index.html`.
- Aligned Open Graph URL with each page's canonical URL.
- Rewrote titles and meta descriptions as page-specific, restrained descriptions.
- Added consistent Open Graph titles/descriptions and changed Twitter cards to `summary` because no approved social-sharing image is included in this package.
- Expanded homepage JSON-LD into a `WebSite`, `Person` and `WebPage` graph using only established profile facts and the existing LinkedIn URL.
- Standardised other pages on page-specific `WebPage` JSON-LD.
- Added `noindex,follow` to the client-side search utility page.
- Updated sitemap to use canonical homepage root and omit the search utility.
- Added `llms.txt` as a cautious discovery summary with explicit anti-invention guidance.

## Deliberate exclusions
- No `og:image` or `twitter:image`: no approved social-sharing image was present in the v1.5.0 package. Add the approved Queen OG artwork after it is supplied and confirmed.
- No Organization, ProfessionalService, Product, Article, Event, Review or FAQ schema: the site does not currently substantiate those entities/content types.
- No `hreflang`: no translated page set exists in this package.
- No custom-domain canonical or CNAME: `QueenInNature.com` has not been confirmed as purchased/configured.
- No fabricated publication dates, ratings, testimonials, speaking events or professional credentials.

## Validation boundaries
This is source-level metadata and structured-data validation, not a live Google indexing test. Validate the published URL with Search Console, Rich Results Test and social preview debuggers after deployment.
