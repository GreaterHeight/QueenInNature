# Changelog — v1.9.0

- Reworked contact form activation so the submit control remains disabled until an HTTPS provider endpoint is configured.
- Corrected misleading contact-page copy that previously implied an email-client submission.
- Added explicit inactive-state messaging and a warning not to submit sensitive information.
- Hardened provider submission handling with HTTPS validation, omitted credentials, redirect rejection, a 15-second timeout and truthful success/failure status.
- Updated service-worker cache namespace to v1.9.0.
- Added `INTEGRATION-READINESS-v1.9.0.md` with provider setup, security, privacy and acceptance requirements.
- Newsletter, analytics and WhatsApp remain inactive pending approved provider/client configuration.
- No browser/device or live provider acceptance is claimed.
