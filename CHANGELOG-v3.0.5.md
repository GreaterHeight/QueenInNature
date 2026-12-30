# Changelog — v3.0.5

## Changed
- Replaced the Insights page hero portrait with the supplied `Smiling-Queen.webp` asset.
- Preserved the existing hero layout, navy overlay, text, responsive treatment and portrait positioning.
- Added `Smiling-Queen.webp` to the service-worker precache.
- Bumped the service-worker cache namespace to v3.0.5 so returning visitors can receive the updated hero asset.

## Asset provenance
- The supplied upload was byte-for-byte identical to the existing repository asset at `assets/images/Smiling-Queen.webp`; no duplicate image file was added.

## Validation boundary
- Source changes are committed to `main`.
- GitHub Actions and the live page must complete deployment/runtime checks before the change is described as verified in production.
