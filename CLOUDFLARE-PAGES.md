# Cloudflare Pages deployment

Production site: https://www.jactrucksaustralia.com.au/

The `jac-truck-web` Cloudflare Pages project deploys automatically from the
`main` branch of `SerenaLTS/JAC_truck_web`. GitHub is the source repository;
GitHub Pages hosting has been unpublished and its deployment workflow removed.

Cloudflare Pages build settings:

- Build command: `npm run build:pages`
- Output directory: `dist-pages`
- Production `PAGES_BASE_PATH`: `/`
- `VITE_ENQUIRY_API_URL`: the Worker origin, without `/api/enquiry`
- `VITE_TURNSTILE_SITE_KEY`: the public Turnstile site key

The enquiry forms use Cloudflare Turnstile and send submissions to the
`jac-truck-enquiry` Worker. The Worker stores them in D1 and calls Google Apps
Script to notify `jactrucks@ltsauto.com.au`.

- `npm ci`
- `npm run dev:pages` — local preview (default base path `/JAC_truck_web/`)
- `npm run build:pages` — static output in `dist-pages/`
- `npm run preview:pages` — inspect the built output

The Pages build reuses the existing React page components, with a small browser
navigation adapter and build-time prefixing of internal URL literals. Each page
has a physical `index.html` so direct links and refreshes work. JavaScript is
required. The existing Vinext/Sites build remains separate.

When adding a new route, update `static/main.tsx`, `scripts/pages-routes.mjs` and
the local URL pattern in `vite.pages.config.ts`. `PAGES_BASE_PATH` controls the
hosting base path. Cloudflare production uses `/`; local GitHub Pages-style
preview paths can use `/JAC_truck_web/`.
