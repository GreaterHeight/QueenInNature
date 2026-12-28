# Queen In Nature v2.3.0 — Production Remediation

**Status:** Pull request review candidate; not merged or deployed.  
**Base:** `main`  
**Branch:** `fix/v2.3.0-production-remediation`  
**Release intent:** Correct source-level safety, PWA cache, URL rendering and focus-indicator defects identified in the v2.2 production audit.

## Changes in this patch

### 1. Contact form fail-safe
- Added explicit `method="post"` and a static fallback action to the homepage and contact-page enquiry forms. Form values will not be placed in a GET query string if JavaScript is unavailable.
- Submit controls are disabled in the source HTML. Existing JavaScript enables submission only when a configured HTTPS endpoint is present.
- No contact provider, endpoint, email routing or data-processing integration has been activated.
- Do not use the forms for confidential information until the owner approves and configures a provider and privacy information.

### 2. PWA cache lifecycle and offline portraits
- Bumped the service-worker cache namespace to `v2.3.0`; the existing activation handler removes older caches in this application's namespace.
- Added the five approved Queen portraits to the core precache.
- This improves the offline asset baseline but does not establish successful installation or offline behaviour on real devices. Browser acceptance remains required.

### 3. URL rendering safeguards
- Search results now accept only same-origin destinations under the site's current base path.
- Editorial links now reject malformed, protocol-relative and non-HTTP(S) destinations.
- These checks apply to URLs supplied through the JSON catalogue/index; they do not replace content review or broader security testing.

### 4. Keyboard focus visibility
- Replaced the low-contrast gold-only focus ring with a functional navy outline and white separation ring.
- WhatsApp floating action receives a contrasting white focus ring against its navy background.
- This is a source-level improvement; WCAG conformance must still be checked in rendered browser states and across all surfaces.

### 5. Source-quality regression checks
- Extended `scripts/validate_site.py` to check fail-closed contact forms, JSON-LD validity, the service-worker cache version, the five approved offline portraits, and presence of URL validation helpers.
- Existing GitHub Actions source-quality workflow will run on the pull request, including Python source validation and JavaScript syntax checks.

## Explicitly not included
- No domain, canonical URL, sitemap, CNAME, DNS or hosting changes. The domain decision remains deferred.
- No changes to Queen's professional history, public claims, articles, resources or other unapproved content.
- No contact/newsletter/analytics provider activation.
- No changes to the commercial package selection or feature pricing.
- No certification that all 58 features are delivered.

## Acceptance still required
1. GitHub Actions source-quality workflow passes.
2. Review the pull request diff.
3. Browser test homepage and contact forms with JavaScript enabled and disabled; verify no form values appear in URLs and no request is sent without a configured endpoint.
4. Test first install, update from the previous service-worker cache, and offline access to core pages and all five portraits.
5. Test keyboard focus on light and dark sections, zoom/reflow and screen-reader navigation.
6. Reconcile the master 58-feature register against the signed Statement of Work and confirmed commercial package before any delivery certification.

**Important:** A passing source-quality workflow is not production acceptance. Merge and deployment should occur only after review and the required owner/browser acceptance checks.
