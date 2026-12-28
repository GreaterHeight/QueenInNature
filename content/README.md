# Queen In Nature editorial content system

This folder contains the source catalogue for the static Insights and Resources sections.

## Files
- `content-index.json` — the editorial catalogue consumed by the browser-side listing script.
- `EDITORIAL-GOVERNANCE.md` — required publication and factual-integrity rules.

## Adding an insight
Add an object to the `insights` array:
- `slug`: lowercase URL-safe unique identifier.
- `title`: approved headline.
- `summary`: concise, accurate summary.
- `datePublished`: ISO date (`YYYY-MM-DD`) after approval/publication.
- `category`: one approved category.
- `tags`: array of relevant terms.
- `author`: use `Queen Obiwulu` only for content she authored or approved as hers.
- `readingTime`: integer minutes, editorial estimate.
- `url`: relative path to the published HTML article.
- `status`: `published` only when final content is approved and available.
- `featured`: boolean.
- `image`: optional path to an approved, relevant image; omit when none exists.

## Adding a resource
Add an object to the `resources` array:
- `slug`, `title`, `summary`, `datePublished`, `category`, `tags`,
  `author`, `resourceType`, `url`, `status`, and optional `file`.
- Do not list a resource as downloadable unless the file exists, rights are confirmed,
  and the download path has been tested.

## Publication rule
The catalogue currently contains no entries. Do not add illustrative/demo entries to production.
Only publish fully approved material and ensure the target HTML page exists before setting `status` to `published`.
