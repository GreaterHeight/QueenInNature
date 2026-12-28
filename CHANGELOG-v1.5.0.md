# Queen In Nature — v1.5.0 PWA, Performance & Accessibility Foundations

## Implemented
- Added a project-path-safe web app manifest and app icons.
- Added service worker registration across all HTML pages.
- Added versioned core-asset precaching, stale-cache cleanup, network-first navigation and offline fallback.
- Excluded POST and cross-origin requests from service-worker interception.
- Added global focus-visible styling, reduced-motion support and forced-colour refinements.
- Added asynchronous image decoding and lazy loading for non-first images.

## Validation boundaries
- Source/package checks only. No live browser, mobile-device, installability, offline, Lighthouse or screen-reader test is claimed.
- External forms/newsletter/analytics remain subject to v1.4.0 configuration and testing.
- First-visit offline use is not guaranteed; cache population requires an online installation visit.

## Release classification
PWA foundation implemented; production acceptance remains dependent on live HTTPS and multi-device validation.
