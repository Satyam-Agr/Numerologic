# NUMEROLOGIC — Master Project Memory

> **Last Updated:** 2026-11-30
> **Project Phase:** React + TypeScript + Vite App (Feature-Folder Architecture Complete, Optimized & Verified) → Next: Contact Page, Blog & Future Dashboard CMS API

## Project Summary

Refactoring the legacy static HTML website of **NUMEROLOGIC** (`www.numerologic.co.in` — consultancy by Dr. Abhaey A Kripalani alias Abhhey Kripallani) into a modern, structured web architecture with a cohesive 3-color design system.

## Current Repository Layout

```text
Numerologic/
├── AGENTS.md                           # Always-on rule enforcing this memory protocol
├── README.md                           # Executive overview, live routes, quick start & docs index
├── .gitignore                          # Excludes content/, .venv/, .venv.zip, node_modules/, dist/, .env*
├── package.json                        # React 19, React Router 7, Vite 6, TypeScript 5
├── tsconfig.json                       # Strict TypeScript config with @/ alias
├── vite.config.ts                      # Vite config with React plugin & @/ alias
├── index.html                          # Vite HTML entry point
├── public/                             # numerologic-logo.jpeg, favicons, robots.txt, sitemap.xml, site.webmanifest
├── src/
│   ├── main.tsx & App.tsx              # Entry point & multi-page route tree (no modal provider)
│   ├── router/routes.ts                # Canonical route constants (/, /numbers, /services, /testimonials, /pricing, /contact, /blog, /privacy, /terms)
│   ├── styles/                         # tokens.css, global.css (incl. .page-hero, .page-cta, .scroll-reveal), spotlight.css
│   ├── services/contentClient.ts       # API-ready CMS client adapter (VITE_CMS_API_BASE_URL) with typed seed fallbacks
│   ├── hooks/                          # useSlidingPill.ts, usePageMeta.ts, useScrollReveal.ts, useContentResource.ts
│   ├── utils/                          # dom.ts (motion-aware scroll helpers), storage.ts (booking & newsletter)
│   ├── components/
│   │   ├── layout/                     # RootLayout, Navbar, Footer, Preloader
│   │   └── ui/                         # BrandMark, NumberBar, PageHero, PageClosingCta, SpotlightCard, ScrollProgress
│   ├── data/                           # homeData.ts, numbersData.ts, rashiData.ts, servicesData.ts, pricingData.ts, testimonialsData.ts, legalData.ts
│   └── pages/
│       ├── home/                       # index.tsx, home.css, Hero/Numerology/Readings/Testimonials/Booking sections
│       ├── numbers/                    # index.tsx, numbers.css, NumberSpotlight, NumberDetailCard
│       ├── services/                   # index.tsx, services.css, ServiceHighlight, ServiceChapter, RashiExplorer + rashi-explorer.css
│       ├── pricing/                    # index.tsx, pricing.css, CurrencyToggle, PricingCard
│       ├── testimonials/               # index.tsx, testimonials.css, StoriesSection, ClienteleSection
│       ├── legal/                      # index.tsx, legal.css
│       ├── PlaceholderPage.tsx         # Single-file scaffold for upcoming routes
│       └── NotFoundPage.tsx            # Single-file 404 page
├── .agents/skills/project-memory/      # Persistent project memory skill & reference map
├── docs/
│   ├── architecture.md                 # Feature-folder structure, shared UI primitives, hooks & CMS contract
│   ├── design-system.md                # 3-color 80/20 token spec, WCAG contrast matrix, navbar/motion/a11y baseline
│   └── content-and-legal.md            # Canonical content/site/ route tree, immutable facts, discrepancies & legal checklist
└── content/                            # [Git-ignored] Legacy archive & structured site JSON
    ├── raw/                            # Read-only legacy archive (26 HTML files + images/SWFs)
    └── site/                           # Refactored structured JSON data matching final web routes
        ├── sitemap.json                # Master route manifest
        ├── _shared/                    # site-config.json, business-profile.json
        ├── home/                       # /
        ├── services/                   # /services + 4 core service sub-folders
        ├── pricing/                    # /pricing (preserved legacy data, pending update)
        ├── contact/                    # /contact (preserved legacy data, pending update)
        ├── privacy/ & terms/           # /privacy & /terms (newly drafted legal pages, pending client review)
        └── blog/                       # /blog + 7 editorial/archive post sub-folders
```

## Site Role Breakdown (Approved by User)

- **Main Pages / Core Services (4 — Graphology retired per user instruction on 2026-11-29):**
  1. Indian (Chaldean) Numerology (`/services/indian-numerology`)
  2. Western (Pythagorean) Numerology (`/services/western-numerology`)
  3. Vaastu Shastra (`/services/vaastu-shastra`)
  4. Baby / Child Names (`/services/baby-names`)
- **Transactional / Info Pages (Preserved Pending Update):**
  - Pricing & Consultation Query (`/pricing`) — `pendingClientUpdate: true`
  - Contact & Offices (`/contact`) — `pendingClientUpdate: true`
- **Blog / Editorial & Archive Pages (7 posts under `/blog`):**
  - Lucky Business Numbers, Meaning of Alphabets, Marital Happiness, Good & Bad Effects of Numbers, Business Partnerships Compatibility, Our Story & Clientele, News & Media Archive.

## Completed Milestones

1. **Content Refactoring (2026-11-21):** Audited 26 legacy HTML pages into structured JSON files under `content/site/`.
2. **React + TypeScript + Vite Migration & Core Pages (2026-11-27–2026-11-29):** Built Home (5× `100svh` sections), Numbers 1–9, Services (4 core disciplines + liquid-drag highlight selector + 12-Rashi explorer), Pricing (click-only sliding currency toggle + 8 cards + NGO pledge), Testimonials (filterable stories + 122-client directory + press archive), and Legal (`/privacy`, `/terms`) pages on the WCAG-AA 3-color design system.
3. **Codebase Optimization, Feature-Folder Remodeling & Docs Rewrite (2026-11-30):** Removed all dead code (unused Modal system, retired bank-transfer DTOs, unused dark-chapter CSS), extracted shared primitives (`PageHero`, `PageClosingCta`, `SpotlightCard`, `BrandMark`, `useSlidingPill`, `dom.ts`), remodeled `src/pages/` into feature folders with `index.tsx` + co-located CSS, shrunk production bundle (`-10.72 kB` raw CSS, `-6.82 kB` raw JS), verified 100% visual/functional parity via Playwright, and rewrote `README.md` + `docs/` from scratch.
4. **Industry-Standard Automated Test Suite (2026-11-30):** Configured Vitest + React Testing Library + V8 coverage (`vitest.config.ts`, `src/test/`) and Playwright Test (`playwright.config.ts`, `e2e/`). Added 11 co-located unit/component suites (58 tests) and 2 Playwright E2E suites (7 tests, desktop + mobile), plus fixed a defensive `CSS.supports` guard in `ScrollProgress.tsx` discovered by the test run.

## Pending / Next Steps

1. **Future Dashboard CMS API:** Connect `VITE_CMS_API_BASE_URL` (`GET /pricing`, `GET /testimonials`) when the admin dashboard backend is built.
2. **Client Updates Pending:** Pricing (`/pricing`) awaits updated figures; Testimonials (`/testimonials` + Home) uses clearly flagged sample reflections (`isDemoData: true`) alongside verified 122 clients and press archive; Legal (`/privacy`, `/terms`) awaits client legal review (`pendingClientReview: true`); Contact (`/contact`) awaits updated contact info and page build.
3. **Remaining Pages:** Build Contact (`/contact`) and Blog (`/blog`, `/blog/:slug`) pages inside `src/pages/contact/` and `src/pages/blog/` feature folders.
4. **Asset Optimization:** Copy/optimize selected archival photography (`abhey.jpg`, `HT.jpg`, `MNS.jpg`, `Abhhey-*.jpg`, etc.) from `content/raw/numerologic/` when adding media galleries.

## Reference Index

- Immutable business data → [business-facts.md](./business-facts.md)
- Routes, folders & JSON schemas → [site-architecture.md](./site-architecture.md)
- Design system, 3-color palette & frontend conventions → [design-system.md](./design-system.md)
- Decisions, legacy discrepancies & changelog → [decisions.md](./decisions.md)
