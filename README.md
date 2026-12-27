# Clear Water Dynamics

The website uses the multipage design formerly called Edition. All changes go into `src/` or `public/`.

## Commands

Use Node.js 22.13 or newer and run `npm ci` from this folder. The optional cwebp executable reduces offline download size. The package command uses zip.

| Command | Result |
| --- | --- |
| `npm run dev` | Builds, watches source and assets, and serves http://localhost:5173/ |
| `npm start` | Builds and serves the current site without watching |
| `npm run build` | Builds and tests the web and offline outputs |
| `npm test` | Rebuilds and checks both outputs, interactions, links, map data and redirects |
| `npm run package` | Runs tests and writes CWD-team-preview.zip |

Use one server at a time. Refresh the browser after the development server reports a rebuild. Stop it with Ctrl+C in its terminal. Set PORT to choose another port.

## Deployment checks

The Website workflow runs on pushes, pull requests and merge queues. It uploads the tested `dist/` directory as the `cwd-website` artifact only after `npm run build` passes. The offline preview stays separate.

Require **Website checks** on protected branches in GitHub. Configure any external deployment service to deploy the tested artifact or run `npm ci && npm run build` and publish `dist/` only on success. Running `node scripts/build.mjs` directly skips the test suite.

## Source layout

- `src/app.jsx` maps page identifiers to React screens. `src/render.jsx` pre-renders them and `src/client.jsx` hydrates them.
- `src/pages/` contains the page components, including Careers.jsx, Company.jsx, Projects.jsx and Study.jsx.
- `src/components/` contains the site shell, navigation, forms, diagrams and common controls.
- `src/content/` contains JSON for projects, solutions, team profiles, insights and maps. Keep state-only locations confidential.
- `src/config/site.js` contains contact details and integration endpoints. Unconfigured forms prepare email drafts.
- `src/routes.js` defines the page directory and navigation. `src/config/paths.js` maps public URLs and legacy bookmarks.
- `src/styles/` contains shared, section-specific and responsive stylesheets.
- `public/` holds brand artwork, photos, font licences and network data.
- `scripts/` builds and serves the site. `tests/` includes the web and offline interaction tests.

## Outputs

Deploy the contents of `dist/` to a host supporting directory index files. Visit `/directory/` for the full page list. Routes include `/careers/`, `/solutions/supply/` and `/projects/kigali/`. Existing bookmarks including `/about/`, `/blog/`, `/pages/` and `/customer-portal/` also work.

For offline review, extract the ZIP and open `preview/directory.html`. The preview uses relative links and embeds images and fonts in CSS. Keep the files together. Both output directories are replaced on each build.

Before public release, confirm contact details, project statuses and rights to publish client names and drawings. The watercolour scenes and article experiments are illustrative.

## Company directory

The Company page combines leadership from `src/content/team.json` with profiles from `src/content/people.json`. Keep each person in one list. For a confirmed staff entry use their display name, role, LinkedIn profile link and a local JPG or PNG under `public/img/team/`. Use a site path such as `/img/team/name.jpg`. Empty photo fields display initials. Empty titles are omitted.

LinkedIn associations and professional descriptions are self-reported. They do not establish payroll status or an official job title. Check these profiles with the company before public release. This is a curated list, with no live LinkedIn sync.
