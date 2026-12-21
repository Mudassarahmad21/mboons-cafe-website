# MB'OONs

Static, responsive cafe website built with Next.js 15 App Router, TypeScript, Tailwind CSS v4, and validated local content.

## Architecture

- Pages are React Server Components by default. Client boundaries are limited to the navigation (current-route highlighting and mobile menu), category tabs (optimistic URL navigation), reservation form (Zod validation and submit), and gallery lightbox (keyboard-controlled native `<dialog>`). `Field` is included in the reservation form's client graph for generated label/error IDs.
- Menu, gallery, cafe, and review content lives in `content/`. Zod parses menu, gallery, review, and reservation data.
- Menu categories are represented in `/menu?category=...`; the selected category is rendered on the server.
- Shared button, row, and field primitives live in `components/ui/`. Color, type, motion, and the single overlay elevation token are defined in `app/globals.css`.
- Reservation POST handling is a validated stub at `/api/reservations`. Replace the handler in `app/api/reservations/route.ts` with a booking provider or authenticated backend call. Keep server-side validation and return `{ "ok": true }` only after that service accepts the request. The current stub logs date, time, and party size without logging contact details.
- Reviews are intentionally empty until verified customer reviews are supplied; no endorsements are fabricated.
- No social profile was supplied, so the footer links to the public email rather than claiming an unverified account.

## Images

Images are local WebP files in `public/images/`, sourced from Unsplash under the Unsplash License. `content/menu.ts` and `content/gallery.ts` statically import images so Next.js generates low-resolution blur placeholders at build time. Next Image serves AVIF or WebP variants based on browser support. Menu source files are 512×512 and gallery files are 1200×900. Replace them with approved cafe photography while preserving descriptive alt text and the same dimensions.

## Development

```sh
npm install
npm run dev
npm run lint
npm run typecheck
npm run format:check
npm run format
npm run build
npm run analyze
```

Development uses Next.js 15's default Webpack bundler because Turbopack 15.5.29 fails to resolve `next/font/google`'s internal font module in this project. The production build uses the default Webpack bundler as well.

`npm run build` runs the production build and then prints shared app-runtime and per-route incremental gzip JavaScript sizes. The route-specific budget is 90 KB; shared framework/runtime chunks are reported separately because the default Next.js 15 App Router runtime itself exceeds that limit in this build. `npm run analyze` opens the Next.js bundle analyzer.

## Performance and accessibility

- Menu and gallery images use responsive `sizes`; menu image sources are compressed WebP and remain within the 60 KB target.
- The production image optimizer is configured for AVIF and WebP output.
- Keyboard support includes skip navigation, visible focus, native dialog focus trapping, Escape-to-close, and left/right gallery navigation. The mobile navigation is keyboard-operable and exposes its expanded state.
- Reduced-motion preferences disable transitions and smooth scrolling.
- Keep Lighthouse mobile checks at 100 for Performance, Accessibility, Best Practices, and SEO on Home, Menu, and Contact; test route bundles and review optimized image output when replacing photography.

## Keyboard walkthrough

1. Press Tab from the page top to reveal and activate “Skip to content”; continue to the main navigation and open the mobile menu with Enter or Space.
2. On Menu, move through category buttons with Tab and activate a category with Enter or Space; the URL updates and the selected items render.
3. On Reservations, tab through each labeled field, correct any field-level validation messages, and submit with Enter while focused in a field or Space on the submit button.
4. On Gallery, focus a thumbnail and press Enter or Space; use Left/Right to change images, Escape to close, and Tab to reach the visible controls.
