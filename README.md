# JAC homepage demo

A responsive single-page concept inspired by the supplied JAC Fleet screenshot.

## Files
- `public/style.css`: reusable, framework-independent design tokens and page/component styles.
- `app/page.tsx`: homepage content and demo interactions.
- `app/globals.css`: framework CSS imports.
- `public/images/`: locally stored reference imagery from https://jacute.com.au/fleet/.

## Preview
`npm install` then `npm run dev -- --port 3000`.

## Design
Primary red `#d71920` (hover `#b9131a`), charcoal/navigation `#1c1f23`, light surface `#f3f3f3`, body text `#3b3c3f`. Locally hosted Montserrat (400/500/600), with Arial/Helvetica fallbacks; 1120px content container; pill-shaped CTAs; white and light-grey alternating sections. Responsive navigation, cards, forms and imagery.

This is a style-based homepage concept, not a pixel-exact copy. All navigation remains within the page. Forms do not transmit or persist data. Fleet specifications, pricing, testimonials and staff information have not been invented. Vehicle images come from the reference site; the social sharing image uses the reference fleet hero.

## Checks
`npm run build` and `npx tsc --noEmit`.

## Reference typography
Verified from https://jacute.com.au/models/jac-hunter/ on 2026-09-30 using computed styles and its public @font-face declarations. Body: Montserrat 400; headings and navigation: 600; buttons: 500. Font files copied from the reference page’s CloudFront URLs into `public/fonts/`. Heading letter spacing uses normal, matching the reference. The text-based placeholder JAC wordmark retains its existing Arial styling.

Public HTML, CSS and delivered JavaScript can be inspected; this does not recover the vendor’s original components, build project, backend or CMS.

The black-and-red theme uses `--jac-accent` / `--jac-accent-hover` and `.btn-primary`; neutral cream accents complement the red and charcoal palette.

## JAC Trucks frontend (November 2026)
- `/`: information-first Trucks homepage.
- `/models`: one page for N45EV / N65EV, including `#n45ev`, `#n65ev`, `#brochure`.
- `/assurance`, `/about`: independent information pages.
- `/contact?tab=fleet-evaluation` and `/contact?tab=eoi`: accessible tabbed forms, with native required/email/postcode validation. Fleet evaluation adds company and fleet-size fields. Each tab retains its draft while switching. Submissions are verified with Turnstile, stored in Cloudflare D1 and emailed to JAC Trucks.
- `/privacy`, `/legal`: explicitly marked placeholders pending approved copy.
- `/sitemap`: links to the complete frontend.
- Shared footer links to the supplied JAC Trucks Australia LinkedIn page. Fixed bottom bar provides Brochure / EOI.
- Brochure PDF, final product specifications, approved assurance/legal/privacy text and destination enquiry email remain to be supplied. No Ute specifications or warranty promises are used for Trucks.
- Local browser automation was unavailable during this update; build, typecheck and HTTP-rendered route/deep-link checks were used. Interactive visual/mobile QA remains outstanding.

## Single model update
N45EV / N65EV is presented as one model, with one homepage card and one model overview at `/models`. Section links are `#overview`, `#specifications`, `#brochure`; old model anchors remain aliases to the same overview. Both contact forms omit the redundant model choice; EOI refers to N45EV / N65EV. The legacy model query parameter is ignored and removed when switching tabs.

## Font loading
Montserrat 400/500/600 is preloaded from the shared HTML head with matching anonymous CORS font requests. `font-display: optional` prevents a late fallback-to-Montserrat swap; slow first loads may retain the fallback for that page view. No JavaScript font gate hides content. Safari cold-cache visual verification remains outstanding because browser tooling is unavailable.

## Enquiry email backend
The enquiry forms use a Cloudflare Worker endpoint in `workers/enquiry/`. It validates and stores submissions in Cloudflare D1, then calls a Google Apps Script Web App to send mail as `jactrucks@ltsauto.com.au`. Records are retained until manually deleted. The production form connection and Turnstile protection are configured and were verified with a labeled test submission. See `workers/enquiry/README.md` for the backend setup and `CLOUDFLARE-PAGES.md` for the frontend deployment.
