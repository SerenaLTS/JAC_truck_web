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
