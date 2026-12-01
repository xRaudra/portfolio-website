# Saurabh Pandey’s portfolio

Standalone portfolio website for Saurabh Pandey. The case studies and demos include reference material from the original recreation.

## Run the production build

From this directory, with Node 22 or newer:

```sh
npm run build
npm run preview
```

The preview prints its local URL. The build produces 22 HTML pages, a custom 404 and a plain-text dossier in `dist/`. The Vercel config sets the build command, publishes `dist/`, enables clean URLs and redirects `/resume` to `/about`. Use the repository root for a Git-connected deployment.

## Source

- `pages.mjs` renders the homepage, work index, about page and eight case studies.
- `projects.mjs` holds case-study content and project metadata.
- `art.mjs` renders original HTML illustrations for the portfolio previews.
- `auxiliary.mjs` renders the dossier, Tara sandbox and Lorem demo.
- `concepts.mjs` renders four independent concept case studies and their stand-alone prototypes.
- `styles.css` and `interactions.js` implement responsive layout, motion, pointer and keyboard behavior, and local demo state.

See [TECHNICAL-ANALYSIS.md](TECHNICAL-ANALYSIS.md) for reference findings, verification and remaining differences.

## Replacing the reference content

`reference-content.json` contains the editable public case-study prose and the image references for Work and the homepage. Media files are stored under `media/` and copied into the production build. The shared portfolio identity and Work and About text live in `pages.mjs` and `projects.mjs`. Replace those files and media as you add your own portfolio content.
