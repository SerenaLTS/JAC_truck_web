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
Primary red `#d71920`, charcoal `#1c1f23`, navigation `#262827`, light surface `#f3f3f3`, body text `#3b3c3f`. Arial/Helvetica font stack; 1120px content container; pill-shaped CTAs; white and light-grey alternating sections. Responsive navigation, cards, forms and imagery.

This is a style-based homepage concept, not a pixel-exact copy. All navigation remains within the page. Forms do not transmit or persist data. Fleet specifications, pricing, testimonials and staff information have not been invented. Vehicle images come from the reference site; the social sharing image is an AI-generated concept.

## Checks
`npm run build` and `npx tsc --noEmit`.
