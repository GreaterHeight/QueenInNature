# Changelog — v2.3.0

## Production remediation

- Made homepage and contact-page enquiry forms fail closed while no approved HTTPS submission provider is configured.
- Added explicit POST method to both forms to prevent GET query-string submission.
- Bumped the service-worker cache namespace and precached the five approved Queen portraits.
- Added destination validation to search results and editorial catalogue links.
- Improved keyboard focus visibility.
- Extended source-quality regression validation.

## Release evidence

- Pull request #3 merged into `main`.
- Merge commit: `247740f3aa9c7f74be38b518e791bdcb5abbf6c8`.
- Source-quality workflow passed.
- GitHub Pages build and deployment jobs passed.

## Not included / outstanding

- No domain, canonical URL, CNAME or DNS changes.
- Contact, newsletter and analytics providers remain unconfigured.
- Real-browser/device, PWA offline/update and assistive-technology acceptance remain outstanding.
- No certification of all 58 commercial features.
