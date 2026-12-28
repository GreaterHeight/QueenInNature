# Applying the v2.2.0 QA patch

This patch is being staged on branch `qa/v2.2.0-production-acceptance` for review. It is not a direct change to the live `main` branch.

Files included:
- `PRODUCTION-QA-v2.2.0.md`
- `PRODUCTION-ACCEPTANCE-RUNBOOK-v2.2.0.md`
- `58-FEATURE-RECONCILIATION-v2.2.0-ADDENDUM.csv`
- `CHANGELOG-v2.2.0.md`
- `scripts/validate_site.py`
- `.github/workflows/source-quality.yml`

This patch does not change public website HTML/CSS/JS and does not activate any provider integration. It is a QA/documentation/automation patch only. It is not a production acceptance certificate.

Review the branch and its pull request before merging to main. The source-quality workflow is configured to run on pushes and pull requests targeting main.
