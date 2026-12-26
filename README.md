# Clear Water Dynamics website

Open [the offline homepage](preview/index.html) for a quick review. For team review, unzip CWD-team-preview.zip and keep the preview folder intact. The brochure and deck can use fallback fonts offline.

## Daily workflow

Run commands inside the website folder. Use Node 22.13 or newer (Node 26 works). On a fresh checkout, run `npm install` once.

| Command | Result |
| --- | --- |
| `npm run dev` | Build and serve at http://127.0.0.1:5173. Save edits under src or public, wait for the build message and refresh the browser. |
| `npm run build` | Regenerate the production and offline folders. |
| `npm start` | Serve the existing production build without watching files. |
| `npm test` | Rebuild and check routes, assets, project records, map entries and redirects. |
| `npm run package` | Run checks and regenerate CWD-team-preview.zip using the zip command. |

Builds, tests and packaging share a local lock using Node’s built-in SQLite module. They wait up to 60 seconds for a running build. You can leave the development watcher running during a manual build.

Stop the server with Control+C. Restart after changing build scripts. The server listens on this Mac only.

## Where to make changes

| Edit | Source |
| --- | --- |
| Contact details, ERP destination, portal, careers and CRM links, navigation labels | [src/config/site.js](src/config/site.js) |
| Homepage headline, company figures and methodology | [company.json](src/content/company.json) |
| Project descriptions, results, gallery and atlas popups | [projects.json](src/content/projects.json) |
| Homepage and About project selection, in display order | [featured-projects.json](src/content/featured-projects.json) |
| Solutions, sector filters and use cases | [solutions.json](src/content/solutions.json) |
| Leadership, clients and testimonials | [team.json](src/content/team.json) and [clients.json](src/content/clients.json) |
| Blog articles | [articles.json](src/content/articles.json) |
| Page sections and ordering | [src/pages](src/pages) |
| Header, footer, cards, forms and other shared UI | [src/components](src/components) |
| Fonts, colours and spacing | [base.css](src/styles/base.css) and the [other styles](src/styles/index.css) in import order. Mobile overrides live in responsive.css. |
| Images | public/img/photos, public/img/clients, public/img/team and the original portfolio files in public/img |
| Atlas and water network viewer | src/templates, src/content/atlas-geometry.json and public/networks-lite.json |
| Standalone presentation and brochure | public/deck.html and public/brochure.html. Update their figures separately. |

## Common edits

- To publish an article, copy an object in articles.json, give it a unique lower-case slug, edit the paragraphs and reference an existing project slug. For a photo named `public/img/photos/river.jpg`, set `pic` to `river`. The article page and listing build automatically.
- For an existing project, keep the slug stable so shared URLs and atlas pins continue to work. Project image paths start with /img/. Check the original handoff shortlist before changing figures. Only use state-level locations for Uttar Pradesh. Never include city or client names there.
- The atlas uses the original SVG. New India projects require a geometry record in src/content/atlas-geometry.json. The build creates the pins and connecting lines automatically. Project text, metrics and the list are generated from projects.json. New solution keys must match the project stage and sector filters.
- For a new top-level page, add the page in src/pages, register its component in src/app.jsx and add its title in src/routes.js or the navigation in src/config/site.js. Use the existing root-relative link pattern so the offline preview also works.

## Project map updates

1. Update the project’s `ongoing` flag and `when` description in src/content/projects.json. Set `asOf` to the date of the latest portfolio review (YYYY-MM-DD). Only explicitly confirmed active work should be marked true. False means the project is outside the ongoing filter and does not imply completion.
2. To change an India location, edit the matching slug in src/content/atlas-geometry.json. Use [x, y] coordinates on the supplied 831 × 936 SVG. The first pair sets the numbered pin, with additional sites in the same order as their names. Uttar Pradesh entries use schematic state-level positions only. Kigali is presented separately.
3. Run `npm test`, then publish the complete dist folder together. While the Projects tab is visible the map checks project-map.json every 60 seconds. A new published snapshot reloads the map. On a failed check, it keeps the last loaded map. The offline preview is a fixed snapshot. No ERP or device location data is queried.

## Delivery

React renders each route to HTML at build time. The browser then activates the interactive components. Only deploy the contents of dist/ to a static host at the domain root with directory indexes enabled. Keep the parent workspace private. The generated dist/, preview/ and ZIP are overwritten during builds or packaging. Source code, public assets, scripts, tests and package.json belong in version control.

Both /access/ and /employee-login/ redirect to the configured ERP host. The public footer links to /customer-portal/. Empty customer, recruitment and enquiry URLs use email drafts. No credentials or form submissions are stored.

The original CWD header logo and browser icon are in public/img/brand. The homepage banner is public/img/photos/cwd-water.jpg, selected in src/content/company.json. The identifying Uttar Pradesh screenshot is excluded.

## Before release
- Confirm external use of six-city programme totals and the 353-acre township figure (older documents say 400).
- Check current status for Kigali, flood early warning, Jharsuguda and the golf resort.
- Confirm the new contact number +91 9164589919 against the legacy +91 9880048695, office address and recruiting mailbox.
- Approve client names, logos, testimonials, article drafts and rights to maps and satellite backgrounds. Check deck and brochure layouts, including updated imagery. See the handoff README.
- Supply employee testimonials with consent, remaining leadership portraits and individual LinkedIn links. The preview uses the company LinkedIn page.
- Verify ERPNext links, test actual submissions and sign-in after configuration, and arrange redirects for legacy PHP URLs.
- Review desktop and mobile layouts in a browser. Automated DOM checks covered links, assets, React interactions, map selection and network captions. They do not check visual layout or canvas rendering.
