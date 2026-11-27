# NUMEROLOGIC — Master Project Memory

> **Last Updated:** 2026-11-27
> **Project Phase:** React + TypeScript + Vite App (Home, Numbers 1–9, Services, Testimonials & Pricing Pages Complete) → Next: Contact Page, Blog & Future Dashboard CMS API

## Project Summary

Refactoring the legacy static HTML website of **NUMEROLOGIC** (`www.numerologic.co.in` — consultancy by Dr. Abhaey A Kripalani alias Abhhey Kripallani) into a modern, structured web architecture with a cohesive 3-color design system.

## Current Repository Layout

```text
Numerologic/
├── AGENTS.md                           # Always-on rule enforcing this memory protocol
├── README.md                           # Project overview, quick start & docs index
├── .gitignore                          # Excludes content/, .venv/, .venv.zip, node_modules/, dist/
├── package.json                        # React 19, React Router 7, Vite 6, TypeScript 5
├── tsconfig.json                       # Strict TypeScript config with @/ alias
├── vite.config.ts                      # Vite config with React plugin & @/ alias
├── index.html                          # Vite HTML entry point
├── public/
│   └── numerologic-logo.jpeg           # Brand emblem (Forest Emerald & Antique Gold)
├── src/
│   ├── main.tsx & App.tsx              # Entry point & multi-page route tree
│   ├── router/routes.ts                # Canonical route constants (/, /numbers, /services, /testimonials, /pricing, /contact, /blog)
│   ├── styles/                         # tokens.css, global.css, home.css, numbers.css, services.css, pricing.css, testimonials.css
│   ├── services/contentClient.ts       # API-ready CMS client adapter (VITE_CMS_API_BASE_URL) with typed seed fallbacks
│   ├── hooks/                          # usePageMeta.ts, useScrollReveal.ts, useContentResource.ts (usePricingCatalog, useTestimonialsCatalog)
│   ├── components/                     # Shared layout (RootLayout, Navbar, Footer, Preloader) & UI (Modal, NumberBar, ScrollProgress)
│   ├── context/ModalContext.tsx        # Global accessible modal state
│   ├── data/                           # homeData.ts, numbersData.ts, rashiData.ts, servicesData.ts, pricingData.ts, testimonialsData.ts
│   └── pages/                          # HomePage (+ TestimonialsSection), NumbersPage, ServicesPage, PricingPage, TestimonialsPage, PlaceholderPage, NotFoundPage
├── .agents/skills/project-memory/      # Persistent project memory skill & reference map
├── docs/
│   ├── color-palette.md                # 3-color palette specification & WCAG contrast matrix
│   ├── codebase-audit.md               # Codebase audit & cleanup report
│   └── content-refactoring-report.md   # Full report of legacy content audit & refactoring
└── content/                            # [Git-ignored] Legacy archive & structured site JSON
    ├── raw/                            # Read-only legacy archive (26 HTML files + images/SWFs)
    └── site/                           # Refactored structured JSON data matching final web routes
        ├── sitemap.json                # Master route manifest (17 routes, 20 JSON files)
        ├── _shared/                    # site-config.json, business-profile.json
        ├── home/                       # /
        ├── services/                   # /services + 5 core service sub-folders
        ├── pricing/                    # /pricing (preserved legacy data, pending update)
        ├── contact/                    # /contact (preserved legacy data, pending update)
        └── blog/                       # /blog + 7 editorial/archive post sub-folders
```

## Site Role Breakdown (Approved by User)

- **Main Pages / Core Services (5):**
  1. Indian (Chaldean) Numerology (`/services/indian-numerology`)
  2. Western (Pythagorean) Numerology (`/services/western-numerology`)
  3. Graphology / Handwriting Analysis (`/services/graphology`)
  4. Vaastu Shastra (`/services/vaastu-shastra`)
  5. Baby / Child Names (`/services/baby-names`)
- **Transactional / Info Pages (Preserved Pending Update):**
  - Pricing & Consultation Query (`/pricing`) — `pendingClientUpdate: true`
  - Contact & Offices (`/contact`) — `pendingClientUpdate: true`
- **Blog / Editorial & Archive Pages (7 posts under `/blog`):**
  - Lucky Business Numbers, Meaning of Alphabets, Marital Happiness, Good & Bad Effects of Numbers, Business Partnerships Compatibility, Our Story & Clientele, News & Media Archive.

## Completed Milestones

1. **Content Refactoring (2026-11-21):** Audited 26 legacy HTML pages into 20 structured JSON files under `content/site/`.
2. **Git & Workspace Setup (2026-11-27):** Extracted `.venv.zip` (static landing prototype), initialized Git repository, and configured `.gitignore` to exclude `content/`, `.venv/`, and `.venv.zip`.
3. **Frontend Cleanup & 3-Color Unification (2026-11-27):** Cleaned `index.html`, `styles.css`, and `script.js` (removed ~500+ lines of dead CSS, fixed invisible scrolled navbar, added accessibility/focus trapping, unified all colors into a WCAG-AA-verified 3-color Forest Emerald / Warm Ivory / Antique Gold system).
4. **Documentation (2026-11-27):** Added `README.md`, `docs/color-palette.md`, and `docs/codebase-audit.md`.

## Pending / Next Steps

1. **Future Dashboard CMS API:** Connect `VITE_CMS_API_BASE_URL` (serving `GET /pricing` and `GET /testimonials`) when the admin dashboard backend is created; frontend `src/services/contentClient.ts` and `usePricingCatalog` / `useTestimonialsCatalog` will switch seamlessly from seed/demo data to live API data without UI rewrites.
2. **Client Updates Pending:** Pricing (`/pricing`) currently renders the preserved legacy fee table and 9 bank accounts awaiting dashboard/client updates; Testimonials (`/testimonials` + Home featured preview) displays clearly flagged sample reflections (`isDemoData: true`) alongside the verified 122-clientele roster and *Hindustan Times* archive. Contact (`/contact`) still awaits client updates and page build.
3. **Remaining Pages:** Build Contact (`/contact`) and Blog (`/blog`, `/blog/:slug`) pages.
4. **Asset Optimization:** Copy/optimize selected real photography (`abhey.jpg`, `HT.jpg`, `MNS.jpg`, `Abhhey-*.jpg`, etc.) from `content/raw/numerologic/` when adding media galleries.

## Reference Index

- Immutable business data → [business-facts.md](./business-facts.md)
- Routes, folders & JSON schemas → [site-architecture.md](./site-architecture.md)
- Design system, 3-color palette & frontend conventions → [design-system.md](./design-system.md)
- Decisions, legacy discrepancies & changelog → [decisions.md](./decisions.md)
