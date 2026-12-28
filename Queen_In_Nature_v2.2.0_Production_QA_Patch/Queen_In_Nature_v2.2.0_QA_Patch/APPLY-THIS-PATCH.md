# Applying the v2.2.0 QA patch

Copy the files into the root of `GreaterHeight/QueenInNature`, preserving folders:
- `PRODUCTION-QA-v2.2.0.md`
- `PRODUCTION-ACCEPTANCE-RUNBOOK-v2.2.0.md`
- `58-FEATURE-RECONCILIATION-v2.2.0-ADDENDUM.csv`
- `CHANGELOG-v2.2.0.md`
- `scripts/validate_site.py`
- `.github/workflows/source-quality.yml`

Then commit and push. The workflow will run on the push. Review its result before relying on the automated source checks.

This patch does not change the public website HTML/CSS/JS and does not activate any provider integration. It is a QA/documentation/automation patch only. It is not a production acceptance certificate.
