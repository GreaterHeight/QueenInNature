# Queen In Nature — Production Acceptance Runbook v2.5.0

## Purpose and status
This runbook replaces the stale acceptance status in earlier deployment documents. It records what can be verified from repository evidence and what must be tested in a real browser/device.

**Current position:** v2.3.0 website remediation was merged and deployed through GitHub Pages. v2.4.0 commercial/technical reconciliation was merged as documentation only. Full production acceptance is **OPEN**.

## Verified repository/deployment evidence
- Repository: `GreaterHeight/QueenInNature`
- Website remediation merge: `247740f3aa9c7f74be38b518e791bdcb5abbf6c8`
- v2.3.0 source-quality and GitHub Pages build/deploy jobs passed (see `PRODUCTION-REMEDIATION-v2.3.0.md`).
- v2.4.0 reconciliation merge: `ea0148f385a33ebf5fe637a0f2a41213e7bd1f1b`.
- Source-quality workflow on v2.4.0 merge commit: run 52291010172, completed successfully.
- v2.4.0 did not change website runtime code.

A successful deployment workflow is not proof that the live pages render correctly or that browser/device acceptance has passed. Tool-level inability to retrieve a public URL is not evidence that the site is down.

## Test sequence and evidence to capture

| ID | Test | Acceptance evidence | Current status |
|---|---|---|---|
| PA-01 | Open all 10 public routes: home, about, experience, expertise, insights, media, opportunities, resources, contact, search | Browser, version, date, screenshots, console/network result | NOT TESTED |
| PA-02 | Verify CSS, JS, images, icons and manifest load | Network panel; no material 404/JS errors | NOT TESTED |
| PA-03 | Desktop navigation and mobile menu; keyboard, Escape and outside-click behaviour | Short screen recording or screenshots; pass/fail per interaction | NOT TESTED |
| PA-04 | Search known and unknown terms | Results and empty-state evidence | NOT TESTED |
| PA-05 | WhatsApp click-to-chat on Android, iOS and desktop | Confirm intended account opens; do not send a message without permission | NOT VERIFIED |
| PA-06 | Contact form with JS enabled/disabled and no endpoint configured | Disabled state; no request; no form values in URL; no false success | SOURCE FAIL-SAFE PRESENT; RUNTIME NOT TESTED |
| PA-07 | Keyboard-only focus, labels, errors and status announcements | Keyboard walkthrough and screen-reader evidence | NOT TESTED |
| PA-08 | Contrast, 200% zoom, narrow reflow and horizontal overflow | Screenshots and measured viewport | NOT TESTED |
| PA-09 | PWA manifest, installability, service-worker update/cache refresh/offline fallback | Device/browser-specific install/update/offline evidence | NOT TESTED |
| PA-10 | Mobile and desktop performance | Lighthouse reports and manual diagnostics | NOT TESTED |

## Integration and content restrictions
- Contact form remains disabled until an approved HTTPS endpoint, privacy wording and processing/retention decisions are supplied.
- Newsletter and analytics remain inactive until providers, identifiers, consent wording and privacy/data-handling decisions are approved.
- Do not place secrets in client-side JavaScript.
- Publish only approved biography, credentials, career history, images, publications, resources and other public claims.
- Empty article/resource collections are intentional until approved content is provided.
- WhatsApp direct click-to-chat is configured as a link; it is not a WhatsApp API/widget integration.

## Domain and release controls
The custom-domain decision remains deferred. Do not add CNAME or change canonical URLs, sitemap, DNS or hosting configuration without approval.

## Defect severity
- **Critical:** site unavailable, data exposure, broken primary navigation, false enquiry-success message.
- **High:** major mobile failure, broken core CTA/search, task-blocking accessibility barrier, PWA update corrupts site.
- **Medium:** isolated visual defect, non-critical broken link, metadata inconsistency.
- **Low:** cosmetic refinement without task impact.

Resolve critical/high defects before acceptance unless the project owner explicitly authorises a documented exception.

## Acceptance evidence record
Complete after testing. Do not prefill results as passed.

| Field | Result |
|---|---|
| Test date/time | PENDING |
| Tester | PENDING |
| Desktop browser/device/version | PENDING |
| Mobile browser/device/version | PENDING |
| Public URL(s) tested | PENDING |
| PA-01 to PA-10 evidence | PENDING |
| Defect references and severity | PENDING |
| Retest results | PENDING |
| Overall production acceptance | OPEN |

## Commercial scope note
The 58-feature reconciliation is maintained separately in `58-FEATURE-RECONCILIATION-v2.4.0.md` and CSV. It distinguishes commercial package baselines from technical evidence and does not infer which package was selected. The signed SOW, final approved quotation and per-deliverable acceptance record are not prerequisites for this runbook or reconciliation, per project instruction.
