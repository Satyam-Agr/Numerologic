# NUMEROLOGIC — Design System & Frontend Memory

> **Last Updated:** 2026-11-30  
> **Canonical Spec:** `docs/design-system.md` & `docs/architecture.md`  
> **Global Stylesheets:** `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/spotlight.css`  
> **Co-located Page Stylesheets:** `src/pages/{home,numbers,services,pricing,testimonials,legal}/*.css`

## 3-Color Palette Architecture (80 / 20 Rule)

Derived directly from `public/numerologic-logo.jpeg` (Deep Forest Emerald + Antique Gold):

1. **Forest Emerald (~40% — Primary Foundation):**
   - Dark surfaces: `--emerald-950` (`#0a1f14`), `--emerald-900` (`#0f2b1c`), `--emerald-800` (`#163b28`)
   - Light-surface ink: `--emerald-700` (`#1b4332`), `--emerald-600` (`#2d5542`), `--emerald-500` (`#425c4e`), `--emerald-400` (`#577163`)
   - Tinted light surfaces & borders: `--emerald-200` (`#c5d4cb`), `--emerald-100` (`#dce6df`), `--emerald-50` (`#eaf0ec`)
2. **Warm Ivory (~40% — Secondary Foundation):**
   - Light canvases & cards: `--ivory-50` (`#fcfaf6`), `--ivory-100` (`#f3eee4`), `--ivory-200` (`#e5ddd0`)
   - Dark-surface ink: `--ivory-50` (`#fcfaf6`), `--ivory-300` (`#cbc1b0`), `--ivory-400` (`#a89f8f`)
3. **Antique Gold (~20% — Accent):**
   - On dark surfaces: `--gold-300` (`#e2c572`), `--gold-400` (`#d4b65c`), `--gold-500` (`#c9a84c`)
   - On light surfaces (WCAG AA ≥ 4.5:1): `--gold-600` (`#805f14`), `--gold-700` (`#664a0d` for error/alert cues paired with `⚠`)

## Frontend Architecture Conventions

- **Stack:** React 19 + TypeScript 5 (strict) + Vite 6 + React Router v7 with feature-folder pages (`src/pages/<feature>/index.tsx` + co-located CSS) and shared primitives (`PageHero`, `PageClosingCta`, `SpotlightCard`, `BrandMark`, `NumberBar`, `ScrollProgress`, `useSlidingPill`).
- **CSS Layers:** `@layer reset, tokens, base, components, utilities;` — no wildcard margin/padding resets, no hardcoded hex/rgba in components (use Tier 2 semantic tokens and `color-mix(in oklab, ...)`).
- **Navbar & Motion:** Translucent frosted-glass sticky navbar (`52%` `--surface-dark` tint + `backdrop-filter: blur(10px) saturate(160%)`) activating past `scrollY > 24px` on Home (always active on subpages); Home sections framed at `min-height: 100svh` on desktop (`> 1024px`); single site-wide compositor-only `.scroll-reveal` animation system mounted once in `RootLayout.tsx` + `global.css`.
- **Accessibility Baseline:** WCAG 2.1 AA contrast across all 17 text/surface pairs, `:focus-visible` rings, skip link, `<main>` landmark, keyboard-accessible cards/tabs/disclosures, `inert` on inactive panels, `⚠`/`✓` non-color status cues, `prefers-reduced-motion`, and `forced-colors: active`.
- **Typography:** `'Lucida Fax', 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif` (`--font-serif`).
