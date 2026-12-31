# Six Insights — Client and Specialist Review Gate v1.0

**Project:** Queen Obiwulu / Queen In Nature  
**Pull request:** #25 — draft  
**Review target:** Six long-form Insights articles (A–F)  
**Status:** Awaiting named human reviewers; no approval is implied by this checklist.

## A. Queen's editorial and professional-representation review

Please review all six articles and confirm:

- [ ] The subject matter and professional positioning are appropriate for Queen's public brand.
- [ ] No wording implies employment experience, responsibilities, authority, client work, systems access, transaction volumes or measurable outcomes that Queen has not verified.
- [ ] Hypothetical examples are clearly illustrative and cannot be mistaken for confidential or actual employer/customer cases.
- [ ] Tone, terminology, clarity and level of detail are suitable for the intended professional audience.
- [ ] The featured homepage article cards and article titles are suitable.
- [ ] Any requested corrections are listed with article letter, heading/paragraph and proposed change.

**Editorial decision:**  
- [ ] Approved as presented  
- [ ] Approved subject to listed corrections  
- [ ] Not approved; further revision required

**Reviewer name / role:** ____________________  
**Date:** ____________________  
**Comments / required corrections:**  
____________________________________________________________

## B. Payments, operations and compliance subject-matter review

A suitably qualified reviewer should assess the accuracy and current applicability of the following:

- [ ] Transaction lifecycle, processing states, reversals, refunds and settlement finality.
- [ ] Wallet, bank, payout and settlement reconciliation distinctions.
- [ ] Discrepancy investigation, evidence retention, accounting corrections and audit trails.
- [ ] Process-flow governance, operational controls and cross-functional responsibilities.
- [ ] Safeguarding and segregation statements against the relevant licence, entity, product and jurisdiction.
- [ ] AML/CFT/CPF and sanctions indicators, escalation language and designated compliance responsibilities.
- [ ] Nigeria Data Protection Act references and role-dependent obligations.
- [ ] PCI DSS scope and applicability to the described cardholder-data environment.
- [ ] CBN policy statements are not confused with binding laws, regulations, circulars or licence conditions.
- [ ] All external references are current and support the nearby claims.

**Specialist decision:**  
- [ ] Approved as presented  
- [ ] Approved subject to listed corrections  
- [ ] Not approved; further revision required

**Reviewer name / qualifications / role:** ____________________  
**Date:** ____________________  
**Comments / required corrections:**  
____________________________________________________________

## C. Technical browser acceptance

Complete on the preview or production-like host before merge:

- [ ] Homepage feature section appears immediately after `personal-section`.
- [ ] Three featured cards display correctly and each opens its intended unique article.
- [ ] All six articles load from the Insights library and direct URLs.
- [ ] Desktop layout and typography checked.
- [ ] Tablet layout and typography checked.
- [ ] Mobile layout, image/diagram scaling and navigation checked.
- [ ] Inline SVG diagrams remain legible at narrow widths.
- [ ] Keyboard-only navigation and visible focus checked.
- [ ] Screen-reader labels and heading hierarchy checked.
- [ ] Colour contrast, zoom and reflow checked.
- [ ] External source links open correctly and use safe link attributes.
- [ ] Canonical URLs, Open Graph and Twitter metadata verified on the deployed host.
- [ ] PWA install, service-worker update, cache refresh and offline behaviour checked.
- [ ] No console errors, broken local assets or unexpected redirects.

**Test environment / browser / device:** ____________________  
**Tester:** ____________________  
**Date:** ____________________  
**Defects and evidence:**  
____________________________________________________________

## D. Release authorisation

The following are separate gates and must not be inferred from one another:

- [ ] Queen's editorial approval recorded.
- [ ] Specialist subject-matter approval recorded.
- [ ] Technical browser acceptance completed.
- [ ] All blocking defects resolved and retested.
- [ ] Explicit project-owner authorisation to merge into `main`.
- [ ] Explicit production deployment approval.

**Release decision:**  
- [ ] Approved for merge and deployment  
- [ ] Hold for corrections / further testing

**Authorising person / role:** ____________________  
**Date:** ____________________


## E. Approval status recorded 31 December 2026

- **Editorial/project approval:** The project owner replied "Approved" in the project continuation conversation after being asked whether Queen's editorial approval and the specialist approval had been obtained. This is recorded as confirmation to proceed with the editorial/project approval gate. The individual reviewer's name, role, date of Queen's own review and any itemised corrections were not supplied; this record does not fabricate those details.
- **Specialist payments/compliance approval:** Not evidenced in the repository or conversation. This gate remains pending until a qualified specialist's approval and identity/qualifications are recorded.
- **Technical browser acceptance:** Not evidenced. This gate remains pending until real browser/device testing is completed and recorded.
- **Production authorisation:** Not granted. The PR remains draft and must not be merged or deployed while the specialist and technical gates remain open.

## Important status rule

Until the applicable human approvals and browser acceptance are recorded, PR #25 must remain a draft and must not be merged or deployed. Automated source-quality success is evidence of repository-level checks only; it is not client, legal, regulatory, accessibility or production acceptance.
