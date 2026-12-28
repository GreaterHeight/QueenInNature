# Queen In Nature — Production Acceptance Runbook v2.2.0

## Verified deployment
- Repository: `GreaterHeight/QueenInNature`
- Branch: `main`
- Commit: `e8ec250d71453cdc8699fd3c05bb85bddcd0486e`
- Pages workflow: [52236158911](https://github.com/GreaterHeight/QueenInNature/actions/runs/52236158911)
- Build and deploy jobs succeeded on 2026-12-28.
- URL: https://greaterheight.github.io/QueenInNature/

Workflow success verifies GitHub Pages build/deploy completion for the commit. It does not establish correct rendering, browser interactions, accessibility, PWA operation or third-party delivery. The public URL could not be independently retrieved through the available browser access; do not infer that it is down.

## Acceptance sequence
1. Open all public routes: homepage, about, experience, expertise, insights, media, opportunities, resources, contact and search.
2. Confirm CSS, JS, photographs, icons and manifest assets load without console/network errors.
3. Test desktop navigation and mobile menu, including Escape, outside click and navigation-close behaviour.
4. Search for a known page term and an unknown term; verify results and empty state.
5. Open WhatsApp on Android, iOS and desktop. Verify the intended account; do not send a message without permission.
6. Confirm contact form explicitly says submissions are not sent while no endpoint is configured.
7. Test keyboard focus order, focus visibility, form labels, status announcements, contrast, 200% zoom and narrow reflow.
8. Test PWA installability, service-worker registration, update activation, cache refresh and offline fallback.
9. Run Lighthouse on mobile and desktop; record scores and diagnostics. A score is not a substitute for manual QA.
10. Record browser/device/version, date, tester, test ID, result, defect reference and evidence.

## Integration restrictions
Do not activate contact, newsletter or analytics until approved provider details, endpoint/IDs, privacy/consent wording, retention and unsubscribe/deletion handling are supplied. Never put secrets in client-side JavaScript.

## Content governance
Publish only approved biography, work history, credentials, achievements, images, publications and resources. Do not invent engagements, projects, testimonials or service offerings. Empty editorial arrays are intentional until approved content is supplied.

## Defect severity
- **Critical:** site unavailable, data exposure, broken primary navigation, false enquiry-success message.
- **High:** major mobile failure, broken core CTA/search, task-blocking accessibility barrier, PWA update corrupts site.
- **Medium:** isolated visual defect, non-critical broken link, metadata inconsistency.
- **Low:** cosmetic refinement without task impact.

Resolve critical/high defects before acceptance unless the project owner explicitly waives them in writing.

## Rollback
Retain the last known-good Git commit. If a release causes a critical regression, revert the affected commit or restore the previous verified release. Record the rollback commit and reason.

## Acceptance record
| Item | Result |
|---|---|
| Deployment workflow | PASS — run 52236158911 |
| Deployed commit | e8ec250d71453cdc8699fd3c05bb85bddcd0486e |
| Public page rendering | NOT VERIFIED |
| Desktop/mobile QA | NOT TESTED |
| Accessibility | NOT TESTED |
| PWA/offline/update | NOT TESTED |
| WhatsApp account resolution | NOT VERIFIED |
| Contact delivery | BLOCKED — endpoint absent |
| Newsletter | BLOCKED — provider absent |
| Analytics | BLOCKED — provider/consent absent |
| Approved content | PENDING |
| Final owner acceptance | PENDING |

Do not mark production acceptance complete until evidence is recorded.
