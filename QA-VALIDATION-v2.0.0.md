# QA Validation — v2.0.0

## Source checks
- Ten public pages contain one floating WhatsApp link each.
- Both authoring templates remain without the floating contact action.
- Every WhatsApp link targets `https://wa.me/2347062634397`.
- Public integration configuration contains the matching international digits-only number.
- Link uses `target="_blank"` with `rel="noopener noreferrer"`.
- CSS includes responsive and keyboard-focus styling.
- Contact form remains disabled while its endpoint is empty.

## Not verified
- WhatsApp account registration or ownership.
- Real device resolution or message delivery.
- Full browser, responsive, assistive-technology, PWA/offline or production-domain acceptance.
- Newsletter, analytics or contact-form provider delivery.

## Release disposition
WhatsApp link implementation is source-configured. Production acceptance is conditional on account-owner confirmation and device testing. This is not a launch certification.
