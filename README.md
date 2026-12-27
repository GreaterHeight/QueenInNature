# Queen In Nature — Static HTML Edition

This edition uses only HTML5, CSS3 and vanilla JavaScript. It does not require Astro, Node.js, Sanity, a CMS, a server or a build step.

## Preview locally
Open `index.html` in a browser, or run a simple local server from this folder:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a GitHub repository (for example `queen-in-nature`).
2. Upload the contents of this folder to the repository root (not the folder itself).
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Current deployment address
Use `https://greaterheight.github.io/QueenInNature/` until a custom domain is purchased and configured. No `CNAME` file is included in this version.

## Before public launch
- Confirm the career dates, titles, qualifications and descriptions with Queen.
- Confirm the recipient email in `assets/js/site.js` (`queeninnature@gmail.com` is provisional).
- Confirm the LinkedIn URL and all public contact details.
- Confirm that all supplied portrait images are approved for public website use.
- Add a working form service if enquiries should be submitted without opening the visitor's email application.
- Connect `QueenInNature.com` in GitHub Pages Settings → Pages → Custom domain, then configure DNS with the domain registrar.

## Important
GitHub Pages serves static files only. No database, private API keys, authenticated member area or server-side form processing should be placed in this repository.
