# Frontend review site

Preview: https://serenalts.github.io/JAC_truck_web/

Push changes to `main` to run `.github/workflows/pages.yml` and update the preview.
No Cloudflare account, custom domain, or backend is needed. Forms are demos: no
information is sent or saved. This URL is public; the preview requests no search
indexing, which is not access control.

- `npm ci`
- `npm run dev:pages` — local preview under `/JAC_truck_web/`
- `npm run build:pages` — static output in `dist-pages/`
- `npm run preview:pages` — inspect the built output

The Pages build reuses the existing React page components, with a small browser
navigation adapter and build-time prefixing of internal URL literals. Each page
has a physical `index.html` so direct links and refreshes work. JavaScript is
required. The existing Vinext/Sites build remains separate.

When adding a new route, update `static/main.tsx`, `scripts/pages-routes.mjs` and
the local URL pattern in `vite.pages.config.ts`. `PAGES_BASE_PATH` controls the
hosting subdirectory; the workflow sets it to `/JAC_truck_web/`.
