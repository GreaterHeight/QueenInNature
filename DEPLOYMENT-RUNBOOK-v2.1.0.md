# Queen In Nature — Deployment Runbook v2.1.0

## Release status

**Deployment readiness package prepared — production deployment not performed.**

The source package has been inspected and source-level checks passed. Live browser navigation from this environment was blocked, and no authenticated GitHub deployment operation was completed. The public GitHub Pages site could not be independently opened during this run. Do not interpret this package as proof that the current live site is updated.

## Repository and hosting target

- Repository: `greaterheight/QueenInNature`
- Hosting: GitHub Pages
- Current project URL: `https://greaterheight.github.io/QueenInNature/`
- Architecture: static HTML5, CSS3 and Vanilla JavaScript
- Custom domain: not configured; do not add a `CNAME`.

## Deployment procedure

1. Download and extract the complete release ZIP.
2. Open the extracted release folder and confirm that `index.html`, `assets/`, `content/`, `manifest.webmanifest`, `service-worker.js`, `sitemap.xml` and `robots.txt` are present.
3. In the GitHub repository, inspect the current default branch and Pages publishing configuration before replacing files.
4. Back up or tag the currently deployed commit so rollback is possible.
5. Upload the **contents** of the release folder to the repository's Pages publishing root. Do not upload the enclosing folder as a nested directory.
6. Preserve repository-specific files that are not part of this package unless their purpose has been checked. Do not introduce a `CNAME`.
7. Commit with a release-specific message, e.g. `Release Queen In Nature v2.1.0 deployment readiness`.
8. Wait for the GitHub Pages deployment workflow to complete successfully.
9. Open the public site and test all page paths, assets, search, navigation, WhatsApp, contact form inactive state and PWA behaviour.
10. Record the deployed commit SHA, deployment time, Pages workflow result, test device/browser and acceptance outcome.

## Mandatory production acceptance

### Identity and content
- Confirm Queen's name, biography, work history, dates, credentials and public-facing copy against approved source materials.
- Confirm supplied photography is used in the correct context and has appropriate alternative text.
- Confirm no draft article/resource template is accidentally linked as a public article.

### WhatsApp
- Confirm the WhatsApp account is controlled by Queen/authorised owner.
- Open `https://wa.me/2347062634397` from Android, iOS and desktop.
- Verify the chat opens the intended account. Do not send a test message without authorisation.

### Contact form
- Keep disabled until an approved HTTPS endpoint is supplied.
- Verify endpoint contract, CORS, spam controls, notifications, privacy terms, retention and deletion.
- Test success, rejection, network timeout, invalid input and repeated submission.

### Newsletter and analytics
- Keep inactive until providers, public identifiers, consent wording, privacy notice and unsubscribe/data-retention behaviour are approved and tested.

### Accessibility, performance and PWA
- Test keyboard-only navigation and visible focus.
- Test screen-reader names, labels, errors and status announcements.
- Test at representative mobile, tablet and desktop sizes.
- Check no unintended horizontal overflow.
- Test manifest, icon loading, installability, service-worker update and offline fallback.
- Run a production Lighthouse audit and remediate material issues.

## Rollback

If the deployment fails or a critical regression appears, restore the previous known-good commit or redeploy the prior release archive. Do not attempt ad-hoc edits on production without recording the change.

## Acceptance record

Complete this record after real deployment:

| Field | Value |
|---|---|
| Deployed commit SHA | Pending |
| GitHub Pages workflow | Pending |
| Public URL checked | Pending |
| Desktop browser/device | Pending |
| Mobile browser/device | Pending |
| WhatsApp account verification | Pending |
| Contact provider test | Blocked — endpoint not supplied |
| Newsletter provider test | Blocked — provider not supplied |
| Analytics/privacy approval | Blocked — not supplied |
| Accessibility acceptance | Pending |
| PWA/offline acceptance | Pending |
| Final approver/date | Pending |
