# Rahul Dadwal · Portfolio

[Live portfolio](https://rahulxdadwal.github.io/portfolio/) · GitHub Pages publishes `dist/` after checks pass on `main`.

Static portfolio with project case studies, a filterable archive, a WebGL hero and a canvas illustration. The contact form prepares a draft in the visitor’s email client.

## Run locally

From this directory, use Node.js and Python 3. No package installation is required.

```sh
node build.cjs
node check.cjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open [localhost](http://127.0.0.1:8765). Run `node check.cjs --links` to list external URLs for separate review.

## Editing

- Edit shared navigation, the hero and footer in `template.html`.
- Edit project records, biography, experience and page layouts in `build.cjs`.
- Edit interactions and the WebGL rendering in `dist/app.js` and `dist/orb.js`. Stylesheets, fonts, screenshots and the résumé also live in `dist/`. Keep that folder when rebuilding.
- Regenerate HTML and SVG files with `node build.cjs` and run the checks again.

Before publishing, test keyboard navigation, reduced motion, touch interactions, project filters and browser Back. Review the résumé and contact details before making the repository public.

## Checks

On each push and pull request, GitHub Actions checks the browser scripts, rebuilds the site and verifies that the committed pages match the source. Local checks cover internal links, unique titles, element IDs and image alt attributes.
