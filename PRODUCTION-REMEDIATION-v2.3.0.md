# Queen In Nature v2.3.0 — Production Remediation

**Status:** Merged into `main` and successfully deployed through GitHub Pages.  
**Pull request:** [#3](https://github.com/GreaterHeight/QueenInNature/pull/3)  
**Merge/deployment commit:** `247740f3aa9c7f74be38b518e791bdcb5abbf6c8`  
**Deployment workflow:** [GitHub Pages build and deployment](https://github.com/GreaterHeight/QueenInNature/actions/runs/52280341992) — build, deploy and report-build-status jobs succeeded.  
**Source-quality workflow:** [Source-quality run](https://github.com/GreaterHeight/QueenInNature/actions/runs/52280343654) — passed.

## Changes included

### 1. Contact form fail-safe
- Added explicit `method="post"` and a static fallback action to the homepage and contact-page enquiry forms. Form values are not placed in a GET query string if JavaScript is unavailable.
- Submit controls are disabled in source HTML. Existing JavaScript enables submission only when a configured HTTPS endpoint is present.
- No contact provider, endpoint, email routing or data-processing integration has been activated.
- Do not use the forms for confidential information until the owner approves and configures a provider and privacy information.

### 2. PWA cache lifecycle and offline portraits
- Bumped the service-worker cache namespace to `v2.3.0`; the existing activation handler removes older caches in this application's namespace.
- Added all five approved Queen portraits to the core precache.
- This improves the offline asset baseline but does not establish successful installation or offline behaviour on real devices. Browser acceptance remains required.

### 3. URL rendering safeguards
- Search results accept only same-origin destinations under the site's current base path.
- Editorial links reject malformed, protocol-relative and non-HTTP(S) destinations.
- These checks apply to URLs supplied through the JSON catalogue/index; they do not replace content review or broader security testing.

### 4. Keyboard focus visibility
- Replaced the low-contrast gold-only focus ring with a functional navy outline and white separation ring.
- WhatsApp floating action receives a contrasting white focus ring against its navy background.
- This is a source-level improvement; WCAG conformance must still be checked in rendered browser states and across all surfaces.

### 5. Source-quality regression checks
- Extended `scripts/validate_site.py` to check fail-closed contact forms, JSON-LD validity, the service-worker cache version, the five approved offline portraits, and presence of URL validation helpers.
- Source-quality workflow passed on the merged commit.

## Explicitly not included
- No domain, canonical URL, sitemap, CNAME, DNS or hosting changes. The domain decision remains deferred.
- No changes to Queen's professional history, public claims, articles, resources or other unapproved content.
- No contact/newsletter/analytics provider activation.
- No changes to commercial package selection or feature pricing.
- No certification that all 58 features are delivered.

## Remaining production acceptance
1. Browser-test homepage and contact forms with JavaScript enabled and disabled; verify no form values appear in URLs and no request is sent without a configured endpoint.
2. Test first install, update from the previous service-worker cache, and offline access to core pages and all five portraits.
3. Test keyboard focus on light and dark sections, zoom/reflow and screen-reader navigation.
4. Conduct mobile and desktop responsive, performance and interaction checks.
5. Reconcile the master 58-feature register against the signed Statement of Work and confirmed commercial package before delivery certification.

**Important:** Automated source checks and a successful GitHub Pages deployment are verified. Full production acceptance is not yet established.
