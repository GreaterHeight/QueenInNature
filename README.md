# Queen In Nature — v2.3.0 Production Remediation

The v2.3.0 source remediation has been merged into `main` and successfully deployed through GitHub Pages.

## Verified release evidence
- Merge commit: `247740f3aa9c7f74be38b518e791bdcb5abbf6c8`
- Pull request: [#3 — Production remediation](https://github.com/GreaterHeight/QueenInNature/pull/3)
- Source-quality workflow: passed.
- GitHub Pages build: passed.
- GitHub Pages deploy job: passed.

## Important acceptance limitation
Successful deployment and automated source checks do not establish full production acceptance. Real-browser and device checks remain outstanding for form behaviour, service-worker update/offline behaviour, keyboard/screen-reader accessibility, responsive layouts and performance. Contact, newsletter and analytics providers remain unconfigured. The final custom-domain decision remains deferred.

## Key documentation
- `PRODUCTION-REMEDIATION-v2.3.0.md` — change summary and outstanding acceptance checks.
- `DEPLOYMENT-RUNBOOK-v2.1.0.md` — deployment and rollback guidance.
- `QA-VALIDATION-v2.1.0.md` — earlier source-check evidence and limitations.

## Architecture
Static HTML5, CSS3, Vanilla JavaScript and GitHub Pages. No CMS or build system. Do not change canonical URLs, sitemap, CNAME or DNS until the final domain is confirmed.
