# Queen In Nature — v1.4.0 Enquiry, Conversion & Engagement Foundations

## Implemented
- Added public-safe integration configuration.
- Reworked enquiry submission into a provider-configurable POST flow with validation, loading state, success/failure messaging and no false confirmation when unconfigured.
- Removed the provisional hard-coded email recipient from the form submission script.
- Added local conversion-event hooks without transmitting analytics data.
- Preserved only the verified LinkedIn social destination.
- Kept newsletter inactive until a provider endpoint is approved.
- Added accessible focus and status styling.

## Not included / awaiting inputs
- Live form provider endpoint and delivery test.
- Confirmed public email address.
- Confirmed WhatsApp number.
- Newsletter provider and subscription endpoint.
- Analytics provider, property/measurement ID and consent requirements.
- Privacy/legal copy and any cookie-consent implementation.

## Release classification
Integration-ready foundations. This release does not claim that third-party enquiry, newsletter, WhatsApp or analytics services are live.
