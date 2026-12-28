# Queen In Nature — Production Status

## Current repository state
- Latest documented website remediation: v2.3.0.
- Latest commercial/technical reconciliation: v2.4.0.
- v2.4.0 reconciliation is merged to `main` in commit `ea0148f385a33ebf5fe637a0f2a41213e7bd1f1b`.
- Source-quality workflow for that reconciliation commit: passed (run 52291010172).
- v2.4.0 is documentation-only; it did not change the public website runtime.

## Production status
The v2.3.0 website remediation was previously merged and deployed through GitHub Pages. Its source-quality checks, Pages build and deployment jobs passed. This establishes a successful repository deployment pipeline, not complete production acceptance.

**Production acceptance remains open.** The following still require real-browser/device evidence:
- All public routes render correctly; assets load without console/network errors.
- Desktop navigation, mobile menu, search and primary calls to action work.
- WhatsApp click-to-chat opens the intended account on Android, iOS and desktop. Do not send a message without authorisation.
- Contact form remains safely disabled without an approved HTTPS endpoint; no false success state or data leakage.
- Keyboard-only navigation, focus visibility, screen-reader names/status, contrast, zoom and reflow.
- PWA installation, service-worker update, cache refresh and offline fallback.
- Mobile/desktop performance and responsive layout.

Contact form delivery, newsletter and analytics remain inactive because provider configuration/approval is absent. The custom-domain decision remains deferred.

## Governing records
- `PRODUCTION-REMEDIATION-v2.3.0.md` — code changes and known limitations.
- `58-FEATURE-RECONCILIATION-v2.4.0.md` and CSV — commercial baseline versus technical evidence.
- `PRODUCTION-ACCEPTANCE-RUNBOOK-v2.5.0.md` — current acceptance procedure and evidence record.
- `scripts/validate_site.py` — source-level checks only.

## Architecture and change controls
Static HTML5, CSS3, Vanilla JavaScript and GitHub Pages. No CMS or build system. Do not change canonical URLs, sitemap, CNAME, DNS, custom domain, external integrations or public content without approval.

## Evidence language
- A merged commit is not proof of deployment.
- A successful Pages build/deploy is not proof of browser/device acceptance.
- Source validation is not runtime validation.
- Repository presence is not proof of a commissioned or commercially completed feature.
- Do not describe all 58 features as delivered or accepted.
