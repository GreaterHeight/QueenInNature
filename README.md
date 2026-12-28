# Queen In Nature — v2.1.0 Deployment Readiness

This package prepares the v2.0.0 website for controlled GitHub Pages deployment and production acceptance.

## Important
**This release has not been deployed to GitHub Pages.** It contains the deployment runbook and acceptance records. Runtime browser tests were blocked by the execution environment. Follow `DEPLOYMENT-RUNBOOK-v2.1.0.md` and complete the acceptance record before declaring launch.

## Key files
- `DEPLOYMENT-RUNBOOK-v2.1.0.md` — deployment, acceptance and rollback procedure.
- `QA-VALIDATION-v2.1.0.md` — actual source-check results and limitations.
- `CHANGELOG-v2.1.0.md` — release changes.
- `assets/js/integration-config.js` — approved WhatsApp number; other provider fields remain unconfigured.

## Architecture
Static HTML5, CSS3, Vanilla JavaScript and GitHub Pages. No CMS or build system. Do not add a CNAME until the custom domain is purchased and DNS is ready.
