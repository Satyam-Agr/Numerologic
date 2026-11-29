# NUMEROLOGIC — Application Architecture

This document describes the frontend architecture of the **NUMEROLOGIC** web application (`React 19`, `TypeScript 5`, `Vite 6`, `React Router v7`).

---

## 1. Feature-Folder Organization (`src/pages/`)

Multi-component pages are structured as self-contained feature folders with an `index.tsx` route entry, co-located subcomponents, and co-located CSS. Single-file utility views stay flat at the root of `src/pages/`.

| Directory / File | Route(s) | Co-located Modules |
| :--- | :--- | :--- |
| `src/pages/home/` | `/` | `index.tsx`, `home.css`, `HeroSection.tsx`, `NumerologySection.tsx`, `ReadingsSection.tsx`, `TestimonialsSection.tsx`, `BookingSection.tsx` |
| `src/pages/numbers/` | `/numbers`, `/blog/good-and-bad-effects-of-numbers` | `index.tsx`, `numbers.css`, `NumberSpotlight.tsx`, `NumberDetailCard.tsx` |
| `src/pages/services/` | `/services`, `/services/:slug` | `index.tsx`, `services.css`, `ServiceHighlight.tsx`, `ServiceChapter.tsx`, `RashiExplorer.tsx`, `rashi-explorer.css` |
| `src/pages/pricing/` | `/pricing` | `index.tsx`, `pricing.css`, `CurrencyToggle.tsx`, `PricingCard.tsx` |
| `src/pages/testimonials/` | `/testimonials` | `index.tsx`, `testimonials.css`, `StoriesSection.tsx`, `ClienteleSection.tsx` |
| `src/pages/legal/` | `/privacy`, `/terms` | `index.tsx`, `legal.css` |
| `src/pages/PlaceholderPage.tsx` | `/contact`, `/blog`, `/blog/:slug` | Single-file upcoming-route shell |
| `src/pages/NotFoundPage.tsx` | `*` | Single-file 404 view |

---

## 2. Shared Layout & UI Primitives

Reusable cross-page chrome lives in `src/components/` and is styled via `src/styles/global.css` and `src/styles/spotlight.css`:

- **Layout Shell (`src/components/layout/`):**
  - `RootLayout.tsx` — Renders the Lo Shu `Preloader`, skip link, sticky `Navbar`, `<main id="main-content">`, `Footer`, hash/route scroll coordinator, and the single site-wide `.scroll-reveal` observer.
  - `Navbar.tsx` — Translucent frosted-glass sticky header (`scrollY > 24` on Home; always glass on subpages) with mobile drawer, Escape/outside-click dismissal, and `BrandMark`.
  - `Footer.tsx` — Brand lockup, Pages navigation, Connect links (`numerologic@gmail.com`, Instagram, Kolkata/Worldwide), Newsletter signup form, and direct `<Link>` routes to `/privacy` and `/terms`.
  - `Preloader.tsx` — Once-per-session Lo Shu 3×3 square reveal that respects `prefers-reduced-motion`.
- **UI Primitives (`src/components/ui/`):**
  - `BrandMark.tsx` — Shared circular emblem + wordmark lockup used in `Navbar` and `Footer`.
  - `PageHero.tsx` — Unified dark Forest Emerald subpage hero (`.page-hero`) supporting `glowOrigin="top-right" | "bottom-left"`, `compact`, and optional `children` (jump bars, currency toggles, metrics, switchers).
  - `PageClosingCta.tsx` — Unified closing CTA band above the footer (`.page-cta`) supporting `surface="dark" | "elevated"`. Used on `/numbers`, `/pricing`, and `/testimonials`.
  - `SpotlightCard.tsx` + `src/styles/spotlight.css` — Shared elevated editorial spotlight frame (top gold border, oversized italic watermark, circular dark-emerald badge, kicker/title/tagline header, and footer bar) powering both `NumberSpotlight` (`/numbers`) and `ServiceHighlight` (`/services`).
  - `NumberBar.tsx` — Interactive 1–9 expression selector supporting `mode="navigate"` (Home → `/numbers?n=X`) and `mode="select"` (in-page spotlight state), complete with archetype hover hints and keyboard arrow navigation.
  - `ScrollProgress.tsx` — Top 3px antique-gold reading progress bar using native CSS `animation-timeline: scroll(root)` with a passive scroll-listener fallback.

---

## 3. Shared Hooks & Utilities

| Module | Responsibility |
| :--- | :--- |
| `src/hooks/useSlidingPill.ts` | Shared `useLayoutEffect` + `ResizeObserver` pill measurement engine returning `{ thumb, trackSize, ready, measureGeometry, syncToIndex }` and midpoint region `dividers`. Powers both Pricing's click-only `CurrencyToggle` and Services' continuous liquid-drag `ServiceHighlight` (via `isLockedRef`). |
| `src/hooks/useScrollReveal.ts` | Exposes `useScrollReveal` (single IntersectionObserver targeting `.scroll-reveal` across routes) and `useActiveSection` (scroll-spy for `/services` chapter jump links). |
| `src/hooks/usePageMeta.ts` | Updates `document.title`, `<meta name="description">`, canonical `<link>`, Open Graph, Twitter Card, and JSON-LD structured data on every route change. |
| `src/hooks/useContentResource.ts` | Generic data-loading hook (`usePricingCatalog`, `useTestimonialsCatalog`). Bypassed synchronously when `VITE_CMS_API_BASE_URL` is unset so Vite HMR updates local seed changes immediately without stale cache entries. |
| `src/utils/dom.ts` | Motion-aware helpers (`prefersReducedMotion`, `getScrollBehavior`, `scrollToTop`, `scrollElementIntoView`). |
| `src/utils/storage.ts` | Email/phone validation, ISO date helper, `localStorage` booking/newsletter persistence, and optional remote `FORM_ENDPOINT` JSON POST. |

---

## 4. Key Interactive Patterns

1. **Numbers `1 → N → 1` Deduplication (`src/pages/numbers/index.tsx`):**
   - Initial load shows Number `1` in `NumberSpotlight` (fixed `460px` desktop height) and Numbers `2–9` below.
   - Selecting any number `N ≠ 1` transitions `NumberSpotlight` to `N` and prepends Number `1` to reveal the complete `1–9` directory.
   - Returning to `1` resets the directory back to `2–9`, preventing visual duplication of Number `1`.
2. **Services Continuous Liquid-Drag Pillbox (`src/pages/services/ServiceHighlight.tsx`):**
   - Pointer drag beyond `5px` smoothly contracts the sliding dark-emerald thumb to `95%` of the mean tab width (`220ms` width transition, `0ms` horizontal tracking) for detent-free scrubbing.
   - A counter-translated `.service-pill-overlay` clipped inside `.service-pill-thumb` ensures only characters physically under the pill render in active ivory/gold ink (`0.00px` measured alignment drift).
   - On pointer release, `resolveRegionIndex(sliderCenter, dividers)` snaps to the region containing the slider's true center and expands back to `100%` of the target tab's width.
   - All 4 panels occupy grid cell `1 / 1` inside `.service-highlight-stack` with `inert` on inactive panels, guaranteeing `0px` vertical layout shift.
3. **Pricing Click-Only Currency Toggle (`src/pages/pricing/CurrencyToggle.tsx`):**
   - Uses `useSlidingPill` with the same masked counter-translated overlay for smooth `320ms` gliding transitions on click, intentionally without pointer drag.
4. **Booking Pre-Selection & Testimonials Deep-Links:**
   - Booking links pass `/?service=<EncodedService>#booking` to pre-select the consultation dropdown in `BookingSection`.
   - Home's `TestimonialsSection` links truncated quotes to `/testimonials#<id>`, where `StoriesSection` resets discipline filters, highlights the target card, and auto-expands its native `<details>` continuation.

---

## 5. CMS API Integration Contract

`src/services/contentClient.ts` decouples the frontend from any specific backend implementation.

- **Environment Variable:** `VITE_CMS_API_BASE_URL` (e.g., `https://api.numerologic.co.in/v1`).
- **Expected Endpoints:**
  - `GET /pricing` → Returns `{ categories: PricingCategory[], ngoPledge?: NgoPledge, currencyNote?: string, updatedAt?: string }`. Categories and items are normalized, filtered by `isActive !== false`, and sorted by `sortOrder`.
  - `GET /testimonials` → Returns `{ items: TestimonialItem[], updatedAt?: string }`. Items are normalized, filtered by `status === 'published'`, and sorted by `sortOrder`.
- **Resilience:** Requests time out after `8000ms` via `AbortController`. Any network error or non-2xx response gracefully falls back to the typed seed catalog and surfaces a `.cms-notice` retry banner.

---

## 6. Automated Testing Strategy

The repository follows a four-layer Testing Trophy setup:

1. **Static Analysis:** `npm run typecheck` (`tsc --noEmit`, `strict: true`).
2. **Unit Tests (`vitest.config.ts`):** Co-located `src/**/*.test.ts` suites verifying pure utilities (`storage.ts`), CMS normalization (`contentClient.ts`), price/excerpt formatters, and immutable business invariants (122 verified clients, 12 Rashis, 9 expression numbers, 4 disciplines, Mother & Child NGO pledge).
3. **Component & Integration Tests (Vitest + React Testing Library + `user-event`):** Co-located `src/**/*.test.tsx` suites testing accessible DOM behavior across `NumberBar`, `BookingSection`, `Footer`, `NumbersPage`, `PricingPage`, `TestimonialsPage`, `RashiExplorer`, and `LegalPage`.
4. **End-to-End Browser Tests (`playwright.config.ts`, `e2e/`):** Real Chromium browser specs verifying cross-route smoke & responsive overflow (`1440×900` and `393×852`), Home `100svh` framing, frosted-glass navbar, Services continuous liquid-drag pillbox (`95%` squeeze & `0px` overlay drift), Pricing sliding currency toggle, and Testimonials deep-linking.
