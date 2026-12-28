# Queen In Nature v2.3.0 — Production Remediation

**Status:** Merged into `main` and successfully deployed through GitHub Pages.  
**Pull request:** [#3](https://github.com/GreaterHeight/QueenInNature/pull/3)  
**Merge/deployment commit:** `247740f3aa9c7f74be38b518e791bdcb5abbf6c8`  
**Deployment workflow:** [GitHub Pages build and deployment](https://github.com/GreaterHeight/QueenInNature/actions/runs/52280341992) — build, deploy and report-build-status jobs succeeded.  
**Source-quality workflow:** [Source-quality run](https://github.com/GreaterHeight/QueenInNature/actions/runs/52280343654) — passed.

## Changes included
1. **Contact form fail-safe:** explicit POST and static fallback action on homepage/contact forms; submit controls remain disabled until a configured HTTPS endpoint is available. No provider, endpoint, email routing or data-processing integration is active.
2. **PWA cache lifecycle:** service-worker cache namespace bumped to v2.3.0 and all five approved Queen portraits added to the core precache. Real installation/offline behaviour remains unverified.
3. **URL safeguards:** search results restricted to safe same-origin destinations under the current base path; editorial links reject malformed, protocol-relative and non-HTTP(S) destinations.
4. **Keyboard focus:** improved source-level focus contrast for general controls and WhatsApp action. Rendered WCAG conformance remains unverified.
5. **Regression checks:** validator extended for contact form safety, JSON-LD, cache version, approved offline portraits and URL validation helpers.

## Explicitly not included
- No custom-domain, canonical URL, sitemap, CNAME, DNS or hosting configuration changes.
- No unapproved biography, career claims, articles, resources, images or public content.
- No contact/newsletter/analytics provider activation.
- No commercial package selection, pricing changes or 58-feature completion certification.

## Production acceptance still required
Use `PRODUCTION-ACCEPTANCE-RUNBOOK-v2.5.0.md` for the current test sequence and evidence record.

The following are not established by the automated source checks or successful deployment:
- Real-browser rendering and interactions across all public routes.
- Desktop/mobile responsive behaviour and performance.
- Keyboard, screen-reader, contrast, zoom and reflow acceptance.
- PWA installability, update activation and offline reliability.
- WhatsApp account resolution on supported device types.
- Contact form delivery (blocked pending approved HTTPS provider); newsletter and analytics (inactive pending approved providers).

## Commercial reconciliation
The current 58-feature working register is `58-FEATURE-RECONCILIATION-v2.4.0.md` and its CSV. Do not infer a selected package or claim all features delivered. The signed SOW, final approved quotation and per-deliverable client acceptance record are excluded from the reconciliation criteria as explicitly instructed.

**Conclusion:** v2.3.0 source remediation and GitHub Pages deployment are evidenced. Full production/browser/device acceptance is still open.
