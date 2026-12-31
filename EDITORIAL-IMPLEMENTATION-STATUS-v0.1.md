# Six Insights Editorial Implementation — Status v0.1

Date: 31 December 2026
Repository: GreaterHeight/QueenInNature
Working branch: feature/six-insights-articles-draft
Production branch: main (unchanged)

## Scope

Six independent long-form article pages have been created from the supplied "6 Articles Details.docx" source. The homepage now has a new professional-insights section inserted immediately after the existing personal-section. The Insights library has been prepared to list the six articles through the existing content/content-index.json and assets/js/editorial.js mechanism.

## Article pages

| Ref | Article | File | Current body word count | Original inline diagrams |
|---|---|---|---:|---:|
| A | Transaction Lifecycle Management: From Initiation to Verified Closure | articles/transaction-lifecycle-management.html | 3,783 | 3 |
| B | Reconciliation Across Wallets, Bank Accounts, Payouts and Settlements | articles/reconciliation-wallets-banks-payouts-settlements.html | 2,825 | 3 |
| C | Finding, Investigating and Resolving Reconciliation Discrepancies | articles/investigating-reconciliation-discrepancies.html | 2,757 | 3 |
| D | Designing Better Process Flows for Clarity, Structure and Efficiency | articles/designing-improving-process-flows.html | 2,874 | 3 |
| E | Cross-Functional Collaboration: The Operating System Behind Smooth Operations | articles/cross-functional-collaboration-smooth-operations.html | 2,438 | 3 |
| F | Data Integrity, Compliance and Risk Management in Payment Operations | articles/data-integrity-compliance-risk-management.html | 2,827 | 3 |

Word counts are calculated from article body text after excluding navigation, footer, SVG markup and page boilerplate. They are draft counts, not the requested final 4,000–5,000 words. All six articles therefore require further editorial expansion before release approval.

## Visual assets

Each article currently contains three original inline SVG explanatory diagrams. These are bespoke editorial diagrams rather than stock photographs. If the final editorial requirement interprets "images" as photographic/editorial imagery rather than explanatory illustrations, additional photo assets will be required before release.

## Website integration

- Homepage section inserted immediately after the existing personal-section.
- Three featured cards follow the supplied screenshot's three-card layout without copying its wording.
- Full six-article catalogue is configured on insights.html.
- Article pages use the existing Playfair Display / DM Sans typography already loaded by the website.
- Responsive article and card styles added in assets/css/editorial-articles.css.
- Six article URLs added to sitemap.xml.
- Six article pages and their stylesheet/catalogue are included in the service-worker precache.
- Service-worker cache namespace advanced to v3.0.6 on this feature branch.

## Research and accuracy controls

The articles reference primary materials including the Central Bank of Nigeria's Payments System Vision 2028 and Payments System Supervision pages, BIS/CPMI Principles for Financial Market Infrastructures, the Nigeria Data Protection Act 2023, and PCI Security Standards Council resources. Regulatory statements are qualified by licence, product and jurisdiction; strategic policy vision is not represented as a substitute for binding rules.

## Release gates still open

1. Expand each article to 4,000–5,000 body words.
2. Conduct a substantive editorial review for repetition, unsupported claims, factual precision and consistent terminology.
3. Verify all references, especially current Nigerian circulars and implementation dates applicable to the relevant licence categories.
4. Decide whether the three inline diagrams per article satisfy the image requirement or whether each article also needs at least three photographic/editorial images.
5. Validate all six pages, internal links, mobile layouts, accessibility, SEO metadata, sitemap and offline behaviour.
6. Run branch-specific quality checks and resolve any findings.
7. Obtain the appropriate editorial approval before merging into main and deploying to production.

## Change control

No files have been changed on main. The production website has not been updated by this work. This is an editorial implementation draft on the named feature branch, not a production release.
