# Queen In Nature — Integration Readiness v1.9.0

## Release purpose

v1.9.0 makes the enquiry pathway safer and more truthful while preparing the static site for provider-backed integrations. It does **not** connect an external provider or claim live delivery. Provider endpoints, account IDs, contact destinations and privacy approvals have not been supplied.

## Contact form changes

- The contact submit control remains disabled until a valid HTTPS endpoint is configured.
- The page no longer claims that the form opens the visitor's email application.
- The form reports clearly that no information is sent while unconfigured.
- The script accepts only HTTPS endpoints, sends without browser credentials, rejects redirects, and applies a 15-second timeout.
- Success is shown only after an HTTP success response. Network/provider errors do not produce a false success message.
- Form content is not written to local storage or analytics by this code.
- The form is not a substitute for server-side validation, spam protection, rate limiting, retention controls or secure provider handling.

## Required configuration before activation

Edit `assets/js/integration-config.js` only after Queen/authorised project owner supplies and approves:

1. `contactFormEndpoint`: provider's production HTTPS submission endpoint.
2. `publicContactEmail`: verified public email, if it is to be displayed.
3. `whatsappNumberInternational`: verified number in international digits-only format, if WhatsApp is approved.
4. `newsletterEndpoint`: provider's approved HTTPS subscription endpoint and matching form contract.
5. `analyticsProvider` and `analyticsMeasurementId`: only after the analytics provider, privacy notice and consent requirements are approved.
6. `integrationsReviewedOn`: date of the latest configuration and delivery test.

Never put private keys, SMTP credentials, passwords, secret tokens or privileged API credentials in this file. GitHub Pages serves it publicly.

## Provider acceptance checklist

Before enabling the contact endpoint:
- Confirm the provider account is owned/controlled by the authorised party.
- Confirm endpoint accepts the form field names: `name`, `email`, `purpose`, `message`.
- Confirm CORS allows the production GitHub Pages origin and expected POST request.
- Confirm provider-side spam protection, abuse controls and notification recipient.
- Confirm data location, processor terms, retention/deletion and privacy notice.
- Submit a controlled test enquiry and verify the received message and sender details.
- Test invalid fields, network failure, provider rejection and repeat submissions.
- Confirm the provider's success response uses an HTTP 2xx status only after accepting the submission.

The current front-end code does not provide server-side validation, spam protection, CAPTCHA, rate limiting or data-retention enforcement. These must be supplied by the provider or a secured backend.

## Newsletter

The current homepage contains an honest inactive-state message, not an active subscription form. Do not add a working sign-up control until the mailing provider, endpoint, consent wording, unsubscribe mechanism and privacy terms are agreed and tested.

## Analytics

No analytics script is enabled. Do not add tracking identifiers until the provider and consent/privacy approach are agreed. The existing local custom event hooks do not transmit data.

## WhatsApp and public contact — v2.0.0 update

The client has supplied and approved the WhatsApp number **+2347062634397**. The public configuration stores it in international digits-only form (`2347062634397`), and the ten public pages display a floating direct-contact link to `https://wa.me/2347062634397`. This is a click-to-chat link only. It does not establish that the number is registered on WhatsApp, that the account is controlled by Queen, or that any message has been delivered. Confirm account ownership and test the link on a real device before launch. The public email remains unconfigured.

## Browser acceptance still required

The environment used for this package could not perform live browser navigation. Before release, test the configured production site in current desktop and mobile browsers, including keyboard access, screen-reader announcements, network failures, provider success/failure, PWA and offline behaviour. The source package is not a launch certification.

## Deployment

Upload the contents of this release folder to the root of `greaterheight/QueenInNature`. Do not add a `CNAME` until QueenInNature.com has been purchased and DNS is ready.
