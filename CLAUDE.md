# Zeus Garage Doors — Claude Context

## What this is
Local service marketing website for Zeus Garage Doors, Kirkland WA. React SPA deployed on Cloudflare Pages.
Lead generation + SEO — no backend, no auth, no database.

## Stack
- **React 18** + **TypeScript** + **Vite** (SWC)
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **React Router v6** — every route is also prerendered to static HTML at build time (`vite-prerender-plugin`)
- **React Hook Form** for form validation
- **PostHog** for analytics — loaded on demand, only if `VITE_POSTHOG_KEY` is set (production currently has no key; GA4 is in `index.html`)
- **Framer Motion** for animations

## Project structure
```
src/
  routes.ts      # Every route → its page, lazy-loaded (one chunk per page). Shared by browser and prerender
  AppShell.tsx   # Layout + <Routes>, rendered identically by browser (App.tsx) and prerender (prerender.tsx)
  App.tsx        # BrowserRouter + AppShell
  main.tsx       # Loads the current page's chunk, then hydrates the prerendered HTML
  prerender.tsx  # Build-time render of each route + per-page <head> (title, meta, canonical, JSON-LD)
  components/    # Reusable UI (QuoteForm, SEOHead, Navbar, Footer, etc.)
  components/ui/ # shadcn/ui library components — don't hand-edit these
  pages/         # One file per route
    locations/   # 14 city pages (Kirkland, Bellevue, Seattle, etc.)
    services/    # 15 service pages (spring, opener, cable, etc.)
    blog/        # 18 blog posts (Blog index lives in pages/BlogIndex.tsx)
  hooks/         # use-mobile, use-toast
  lib/           # cn() utility, lazyPage(), SEO collector context for the prerender
  data/          # trust.ts — owner details, real Google reviews (empty until real ones exist)
public/          # Static assets, fonts/, sitemap.xml, robots.txt, llms.txt, _headers, _redirects
scripts/         # generate-sitemap.cjs — run via `npm run build`
```

## Commands
```bash
npm run dev        # Dev server on :8080
npm run build      # Regenerates sitemap then builds + prerenders to /dist
npm run preview    # Serve /dist locally (test the real prerendered output here, not in dev)
npm run lint       # ESLint
npm run test       # Vitest
```

## Key conventions
- Every page exports a default component and receives `SEOHead` with full schema markup
- Location pages follow the pattern in `src/pages/locations/KirklandLocation.tsx` — one standalone file per city, with city-specific copy (never a find-and-replace clone)
- Service pages follow the pattern in `src/pages/services/SpringReplacementPage.tsx`
- Adding a page: add one entry to `ROUTES` in `src/routes.ts` (that makes it a route, its own chunk, and a prerendered HTML file) and add it to the PAGES array in `scripts/generate-sitemap.cjs`
- When adding a city, also add it to every city list: `BUSINESS.areaServed` in `SEOHead.tsx`, `LOCATIONS_NAV` in `Navbar.tsx`, `LOCATIONS` in `Footer.tsx`, `CITIES` in `ServicePage.tsx` and `ServiceAreaPage.tsx`, `CommunitiesGrid.tsx`, the city chips on the About / Contact / Quote pages, and `public/llms.txt`
- When adding a service page, also add it to the card groups in `pages/ServicesPage.tsx` and the `SERVICES` list in `Footer.tsx`
- Claims the owner set (Nov 2026): never promise an exact arrival or callback time — emergency wording is "ASAP", otherwise "as soon as possible" / "same-day" (drive-time facts on city pages are fine). The warranty is on parts only and its length is not stated: write "warranty on parts", never "5-year" or "labor"
- The LocalBusiness schema address is always the real Kirkland address. Cities we serve go in `areaServed` — never in the address (NAP consistency)
- Structured data is JSON-LD only, emitted by `SEOHead`. Don't add microdata (`itemScope` / `itemProp`) — it creates duplicate entities
- Internal links must point at real routes and canonical URLs end with a trailing slash. The hubs are `/services` (all services, `pages/ServicesPage.tsx`) and `/service-area` (all cities); there is no `/locations` index page
- Brand colors: Navy `#1B2A3B`, Gold `#C9A84C` — use Tailwind aliases `navy-*` / `gold-*`

## Design system (keep every page on it)
- One font: Plus Jakarta Sans (self-hosted). `font-display` and `font-sans` are the same font — no serif headings
- Colours: `navy`, `navy-deep` (#0D1622, dark sections), `gold`. Small gold text on a light background must be `text-gold-ink` (#8A6D29) — plain gold is unreadable there; plain gold only on dark backgrounds
- Shared classes in `src/index.css`: buttons `.btn` + `.btn-gold` / `.btn-navy` / `.btn-glass` (on dark) / `.btn-outline` (on light), sizes `.btn-lg` / `.btn-sm`; surfaces `.card` (+ `.card-hover`), `.card-glass` (on dark), `.bg-navy-mesh` (dark section background); icons in `.icon-tile` / `.icon-tile-dark`; `.eyebrow` for the small label above a heading (picks gold or gold-ink from the section background)
- Inner pages start with `PageHero` and end with `CtaBand`. New pages use both
- Icons are lucide-react line icons — no emojis in the UI. Service-page data marks `whyZeusPoints[].icon` with an emoji; `FeatureIcon` turns it into the matching lucide icon (add new emojis to its map)
- Owner details and reviews live in `src/data/trust.ts`; their sections stay hidden until real data is added. Never add placeholder or invented reviews, names or photos
- FAQ answers stay in the HTML: accordions collapse them with CSS (closed answers are `inert`), they don't remove them — search engines and AI assistants read them
- Phones: the bottom bar has Call / Text / Quote; the floating "Free Quote" button is desktop-only. Form inputs use 16px text (smaller makes iPhones zoom in)
- Article tables scroll inside their own box on phones (`prose-table:block overflow-x-auto` in `BlogPost`) — no page may scroll sideways at 360px

## Performance rules (each one fixed a real problem — don't undo them)
- The prerender and the browser's first render must produce identical HTML, or React throws the prerendered page away and re-renders it (slow, flickers, and once caused a crash on the homepage). Keep browser-only code (`window`, `localStorage`, timers) inside effects, never in render. Format dates with `timeZone: "UTC"` (a local-timezone format showed every blog date one day early to US visitors). Never read the clock in render — the footer © year is `__BUILD_YEAR__`, fixed at build time in `vite.config.ts`
- `vite-prerender-plugin` bundles `src/prerender.tsx` and everything it imports statically into the chunk every visitor downloads. Never import pages or server-only modules there statically — pages come through `routes.ts`, and `react-dom/server` is a dynamic import inside `prerender()`
- Above-the-fold entrance animations use the CSS classes `animate-fade-up` / `animate-fade-in` (stagger with an inline `animationDelay`), not framer-motion `initial` — framer-motion server-renders `opacity: 0`, which hides the prerendered content until all JS has loaded. `whileInView` for content further down the page is fine
- Never hide `#root` (or the page) until JS loads — the prerendered HTML is the first paint
- Fonts are self-hosted: `@font-face` + preload in `index.html`, files in `public/fonts`. Don't add Google Fonts links or `@import`s
- Hashed files in `/assets/*` and fonts in `/fonts/*` are cached for a year (`public/_headers`); a replaced font file needs a new filename
- Phones get the centre-cropped `hero-*-mobile.webp` homepage images through `<picture>` in `HeroCarousel.tsx`; only the first slide's image is high-priority

## What's intentionally not strict
- `tsconfig` has `strict: false` — intentional for development speed
- `eslint` has `no-unused-vars: off` — intentional
- Don't enable these without a full cleanup pass first

## Lead handling
- Both quote forms send through `sendQuoteRequest()` in `src/lib/quote-requests.ts`, which sends every lead two ways in parallel: (1) the "Zeus Leads" Google Sheet's Apps Script web app (`script.google.com/macros/s/…/exec`) — adds a row (Name…Status, Page, Source) and texts the owner's cell from the Quo business number through the Quo API; sent as `text/plain` so there's no CORS preflight; the script and the Quo API key live only in the sheet (Extensions → Apps Script), never in this repo; (2) FormSubmit (`formsubmit.co/ajax/info@zeusgaragedoorswa.com`), which emails the business inbox. Both hosts are in the CSP `connect-src` in `public/_headers` (the sheet also needs `script.googleusercontent.com`, where Apps Script redirects). Make.com is no longer used (its scenario silently stopped in Nov 2026). The form shows success as soon as either route confirms (the sheet answers `{"ok":true}`; FormSubmit answers 200 even when it didn't send — check its JSON `success`) and reports failure only when neither did, then shows "call 425-448-6443" — never a success message for a lead that didn't arrive. Each lead also carries `page` (the path it was sent from). FormSubmit holds each submission ~60 s before answering (its delay for captcha-less forms), so the email route is sent form-encoded (no preflight) with `keepalive` and a 120 s timeout — don't shorten it or switch it back to JSON. Changing the Apps Script needs a new version: Deploy → Manage deployments → Edit → New version (keeps the same URL)
- `QuotePopup` (mounted in `AppShell`) offers the quote form after 45 s on the site, counted across pages; never on /quote or /contact, never while the visitor is typing in a form, never again once closed or after any quote is sent. Don't test forms against the live FormSubmit or sheet routes — intercept both requests (a real sheet request also texts the owner)

## Deployment
Cloudflare Pages auto-deploys on push to `main`. Build command: `npm run build`, output dir: `dist`.
