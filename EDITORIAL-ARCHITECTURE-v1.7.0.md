# Editorial Architecture Notes — v1.7.0

The Insights and Resources sections now use a shared JSON catalogue and a small client-side renderer. Catalogue entries are only rendered when `status` is `published`. The production catalogue is intentionally empty at this stage.

The detail templates are excluded from indexing and sitemap. When an approved article/resource is created, publish it as its own HTML file with unique metadata and add its URL to the sitemap. Do not simply expose the template as an article.

The site search reads the same catalogue and adds published entries to its search corpus. This keeps editorial discovery consistent without introducing a CMS.
