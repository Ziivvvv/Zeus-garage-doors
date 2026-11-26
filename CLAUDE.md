# Zeus Garage Doors — Claude Context

## What this is
Local service marketing website for Zeus Garage Doors, Kirkland WA. React SPA deployed on Cloudflare Pages.
Lead generation + SEO — no backend, no auth, no database.

## Stack
- **React 18** + **TypeScript** + **Vite** (SWC)
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Router v6** — all routes are client-side, Cloudflare Pages handles SPA rewrites
- **React Hook Form** for form validation
- **PostHog** for analytics (init skipped if `VITE_POSTHOG_KEY` env var is absent)
- **Framer Motion** for animations

## Project structure
```
src/
  components/    # Reusable UI (QuoteForm, SEOHead, Navbar, Footer, etc.)
  components/ui/ # shadcn/ui library components — don't hand-edit these
  pages/         # One file per route
    locations/   # 14 city pages (Kirkland, Bellevue, Seattle, etc.)
    services/    # 15 service pages (spring, opener, cable, etc.)
    blog/        # 18 blog posts (Blog index lives in pages/BlogIndex.tsx)
  hooks/         # use-mobile, use-toast
  lib/           # cn() utility only
public/          # Static assets, sitemap.xml, robots.txt
scripts/         # generate-sitemap.cjs — run via `npm run build`
```

## Commands
```bash
npm run dev        # Dev server on :8080
npm run build      # Regenerates sitemap then builds to /dist
npm run lint       # ESLint
npm run test       # Vitest
```

## Key conventions
- Every page exports a default component and receives `SEOHead` with full schema markup
- Location pages follow the pattern in `src/pages/locations/KirklandLocation.tsx` — one standalone file per city, with city-specific copy (never a find-and-replace clone)
- Service pages follow the pattern in `src/pages/services/SpringReplacementPage.tsx`
- When adding a new page, register it in three places or it ships broken: the lazy route in `src/App.tsx`; the import, `ALL_ROUTES` entry, and route in `src/prerender.tsx` (without this it is not prerendered and crawlers get the homepage HTML); and the PAGES array in `scripts/generate-sitemap.cjs`
- When adding a city, also add it to every city list: `BUSINESS.areaServed` in `SEOHead.tsx`, `LOCATIONS_NAV` in `Navbar.tsx`, `LOCATIONS` and the city matrix in `Footer.tsx`, `CITIES` in `ServicePage.tsx` and `ServiceAreaPage.tsx`, `CommunitiesGrid.tsx`, the city chips on the About / Contact / Quote pages, and `public/llms.txt`
- The LocalBusiness schema address is always the real Kirkland address. Cities we serve go in `areaServed` — never in the address (NAP consistency)
- Structured data is JSON-LD only, emitted by `SEOHead`. Don't add microdata (`itemScope` / `itemProp`) — it creates duplicate entities
- Internal links must point at real routes and canonical URLs end with a trailing slash. The hubs are `/services` (all services, `pages/ServicesPage.tsx`) and `/service-area` (all cities); there is no `/locations` index page
- When adding a service page, also add it to the card groups in `pages/ServicesPage.tsx` and the `SERVICES` list in `Footer.tsx`
- Brand colors: Navy `#1B2A3B`, Gold `#C9A84C` — use Tailwind aliases `navy-*` / `gold-*`

## What's intentionally not strict
- `tsconfig` has `strict: false` — intentional for development speed
- `eslint` has `no-unused-vars: off` — intentional
- Don't enable these without a full cleanup pass first

## Known stubs (things not yet wired up)
- `QuoteForm.tsx` `sendToDispatch()` is a mock (1.5s timeout). Replace with real Zapier/webhook URL when available.

## Deployment
Cloudflare Pages auto-deploys on push to `main`. Build command: `npm run build`, output dir: `dist`.
