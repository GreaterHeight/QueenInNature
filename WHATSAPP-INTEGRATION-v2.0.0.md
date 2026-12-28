# WhatsApp Integration — v2.0.0

## Approved destination
- Client-confirmed number: **+2347062634397**
- Stored public configuration: `whatsappNumberInternational: "2347062634397"`
- Direct chat URL: `https://wa.me/2347062634397`

## Implementation
- Added a floating WhatsApp action to all ten public HTML pages.
- Link opens in a new tab and includes `rel="noopener noreferrer"`.
- Accessible name: “Message Queen Obiwulu on WhatsApp”.
- Added responsive styling and a visible keyboard-focus treatment.
- No prefilled message, personal data, tracking pixel or API credential is included.

## Acceptance still required
1. Confirm the supplied number is registered on WhatsApp and controlled by Queen/authorised owner.
2. Open the link on Android, iOS and desktop and verify it resolves to the intended account.
3. Send a controlled test only with the account owner's permission; confirm receipt with the owner.
4. Check the floating control does not obscure page content, form controls or mobile navigation on supported screen sizes.

A correctly formed `wa.me` URL is not evidence of account ownership, reachability or message delivery. No live device test is claimed in this release.
