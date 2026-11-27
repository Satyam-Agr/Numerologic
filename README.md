# NUMEROLOGIC — By Abhhey Kripallani

Modern multi-page **React + TypeScript + Vite** web application for **NUMEROLOGIC** (`www.numerologic.co.in`), the numerology, graphology, Vaastu Shastra, and baby-naming consultancy led by **Dr. Abhaey A Kripalani alias Abhhey Kripallani**.

## Tech Stack

- **React 19** + **TypeScript 5** (strict mode)
- **Vite 6** (fast HMR & optimized production builds)
- **React Router v7** (multi-page routing with view transitions aligned with `site-architecture.md`)
- **Modern Layered CSS** (`@layer reset, tokens, base, components, utilities`) with a strict 3-color (80/20) WCAG 2.1 AA design system
- **Playwright** (automated desktop/mobile layout, contrast, and interaction verification)

## Implemented Pages & Features

| Route | Status | Highlights |
| :--- | :---: | :--- |
| `/` | Complete | 5 single-frame (`100svh`) desktop sections: Hero, Art of Numerology (`1–9` bar), 5-Service Bento Grid, Featured Testimonials preview (auto-excerpted), and Booking Form with `?service=` pre-selection |
| `/numbers` | Complete | Interactive `1–9` Expression Number spotlight with deduplicated sequential directory and keyboard arrow navigation |
| `/services` & `/services/:slug` | Complete | Vertical editorial chapters for all 5 core disciplines (Chaldean, Pythagorean, Graphology, Vaastu, Baby Names + interactive 12-Rashi Explorer) and 13 Allied Consultations |
| `/testimonials` | Complete | API-ready client reflections with discipline filters & searchable `<details>` full-story expansion, verified **122-clientele** searchable A–Z directory, and *Hindustan Times* (Aug 2007) press archive |
| `/pricing` | Complete | API-ready consultation fee catalog (INR & USD toggle across 9 tiers), Mother & Child NGO pledge, and 9 bank accounts across 2 beneficiary trusts with responsive tables & one-click copy |
| `/contact`, `/blog`, `/blog/:slug` | Scaffolded | Themed placeholder routes ready for upcoming pages |

- **Frosted-Glass Sticky Navbar:** Translucent Forest Emerald glassmorphism (`52%` tint + `backdrop-filter: blur(10px) saturate(160%)`) activating smoothly past `scrollY > 24px`.
- **Site-Wide Scroll-Appear Motion:** Unified compositor-only (`opacity` + `translateY`) staggered reveals managed in `RootLayout.tsx` + `src/styles/global.css`, fully respecting `prefers-reduced-motion`.

## Project Structure

```text
Numerologic/
├── index.html                      # Vite HTML entry point
├── package.json                    # Scripts & dependencies
├── tsconfig.json                   # Strict TypeScript config (@/ alias)
├── vite.config.ts                  # Vite & React plugin config
├── public/
│   ├── numerologic-logo.jpeg       # Brand emblem (Forest Emerald & Antique Gold)
│   ├── robots.txt                  # Crawler rules
│   ├── sitemap.xml                 # XML sitemap covering active routes
│   └── site.webmanifest            # Web app manifest
├── src/
│   ├── main.tsx                    # React root mount + BrowserRouter
│   ├── App.tsx                     # Multi-page route definitions
│   ├── router/routes.ts            # Canonical route constants
│   ├── services/contentClient.ts   # API-ready CMS client adapter (VITE_CMS_API_BASE_URL)
│   ├── hooks/
│   │   ├── useContentResource.ts   # usePricingCatalog & useTestimonialsCatalog hooks
│   │   ├── usePageMeta.ts          # Per-route document title, meta & JSON-LD manager
│   │   └── useScrollReveal.ts      # Site-wide IntersectionObserver scroll-reveal & scroll-spy
│   ├── styles/
│   │   ├── tokens.css              # Tier 1 & Tier 2 3-color design tokens
│   │   ├── global.css              # Reset, base, shared layout, glass navbar, scroll reveals
│   │   ├── home.css                # Home single-viewport sections & featured testimonials
│   │   ├── numbers.css             # Interactive Numbers 1–9 page styles
│   │   ├── services.css            # Vertical-chapter Services & Rashi explorer styles
│   │   ├── pricing.css             # Pricing catalog, NGO pledge & responsive bank tables
│   │   └── testimonials.css        # Client reflections, 122-clientele directory & press styles
│   ├── types/index.ts              # Shared TypeScript interfaces & CMS DTOs
│   ├── data/                       # Typed seed & static data (home, numbers, services, rashi, pricing, testimonials)
│   ├── utils/storage.ts            # Validation, localStorage & optional webhook helpers
│   ├── context/ModalContext.tsx    # Global accessible modal state
│   ├── components/
│   │   ├── layout/                 # RootLayout, Preloader, Navbar, Footer
│   │   └── ui/                     # Modal, NumberBar, ScrollProgress
│   └── pages/
│       ├── HomePage.tsx            # Home composition (Hero, Numerology, Readings, Testimonials, Booking)
│       ├── home/                   # Home section components
│       ├── NumbersPage.tsx         # Interactive Numbers 1–9 page + numbers/
│       ├── ServicesPage.tsx        # Vertical Services page + services/
│       ├── TestimonialsPage.tsx    # Testimonials, 122-clientele & press page
│       ├── PricingPage.tsx         # Consultation charges, NGO pledge & bank transfer details
│       ├── PlaceholderPage.tsx     # Themed route scaffold for upcoming pages
│       └── NotFoundPage.tsx        # Themed 404 fallback page
├── docs/
│   ├── color-palette.md            # 3-color (80/20) palette specification & WCAG contrast matrix
│   ├── codebase-audit.md           # Code quality audit & refactoring summary
│   └── content-refactoring-report.md # Legacy site content audit & JSON refactoring report
├── .agents/skills/project-memory/  # Persistent cross-session project memory map
├── AGENTS.md                       # Repository rules & context protocol
├── .gitignore                      # Excludes content/, .venv/, .venv.zip, node_modules/, dist/, .env*
└── content/                        # [Git-ignored] Legacy HTML archive & structured site JSON
```

## Quick Start

```bash
npm install
npm run dev
```

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Run TypeScript check (`tsc --noEmit`) and build production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript compiler checks without emitting files |

### Connecting the Future Dashboard CMS API

Pricing (`/pricing`) and Testimonials (`/testimonials` + Home featured preview) are built against a decoupled frontend adapter (`src/services/contentClient.ts`):

- **Default (No API configured):** Leave `VITE_CMS_API_BASE_URL` unset. The app serves typed local seed data immediately with zero network requests.
- **When your Dashboard API is ready:** Set `VITE_CMS_API_BASE_URL` in `.env.local` (e.g., `VITE_CMS_API_BASE_URL=https://api.numerologic.co.in/api`). The frontend will fetch `GET /pricing` and `GET /testimonials` automatically, applying `displayOrder`, `active`/`published` filtering, numeric INR/USD formatting, and word-boundary excerpting without UI changes.

### Optional Form Backend
By default, booking requests and newsletter signups are persisted locally in `localStorage`. To forward submissions to a backend or Formspree endpoint, set `FORM_ENDPOINT` in `src/data/homeData.ts`.

## Documentation Index

- **[Color Palette Guide](./docs/color-palette.md)** — Full 3-color palette audit, token architecture, and WCAG 2.1 AA contrast ratios
- **[Codebase Audit & Cleanup](./docs/codebase-audit.md)** — Dead-code removal, bug fixes, and accessibility upgrades
- **[Content Refactoring Report](./docs/content-refactoring-report.md)** — Legacy HTML site audit and structured `content/site/` JSON architecture
