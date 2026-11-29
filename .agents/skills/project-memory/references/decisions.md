# NUMEROLOGIC — Architectural Decisions & Changelog

## 2026-11-21 — Initial Content Refactoring & Memory Setup

### Decisions Made
1. **Consolidated Multi-Page Legacy Articles into Single Structured Resources:**
   - Merged `graphology-india01/02/03.html` → `/services/graphology`
   - Merged `vaastu-shastra-india01/02.html` → `/services/vaastu-shastra`
   - Merged `numerology-marriage01/02.html` → `/blog/marital-happiness-numerology`
   - Merged `numerology-goodbad01/02.html` → `/blog/good-and-bad-effects-of-numbers`
   - Merged `numerology-partnerships01/02/03/04.html` → `/blog/business-partnerships-compatibility` (normalized all 45 unordered pairs `(a, b)` for `1 <= a <= b <= 9`, eliminating 36 broken "See No. X and No. Y" jumps)
   - Merged `numerology-query.html`, `numerology-family.html`, and `numerology-thankyou.html` → `/pricing` (both Individual and 4-Member Family query forms unified under one route)
   - Merged `numerology-aboutus.html` and `numerology-clientale.html` → `_shared/business-profile.json` + `/blog/founder-story-and-clientele`

2. **Handled Duplicate Service Mention Gracefully:**
   - User listed `[VAASTU SHASTRA]` twice in the initial prompt; treated as the 5 distinct flagship services: Indian (Chaldean) Numerology, Western (Pythagorean) Numerology, Graphology / Handwriting Analysis, Vaastu Shastra, and Baby / Child Names.

3. **Editorial Modernization & Quality Fixes on Generic Content:**
   - Replaced 2000s keyword-stuffed SEO tags (including erroneous titles such as Baby Names meta on `numerology-goodbad02.html` and typos like `astalavista`, `Numerlogy`) with clean, page-specific SEO metadata.
   - Removed outdated/stereotypical generic copy in `vaastu-shastra-india02.html` (geopolitical claims about Africa/India) and `numerology-babynames.html` (outdated personality stereotypes) while preserving 100% of authentic Vaastu principles (Paanchbhootas, 10 natural energies, directional logic) and all 12 Rashi Lords, auspicious syllable lists, and sign matches.
   - Fixed typos/encoding issues (``, `preservig`, `weather`, `horiculture`, `doe's`, `period` → Peridot with safe consultation disclaimer).

4. **Legacy Business Discrepancies Flagged (Not Silently Altered):**
   - **Pricing mismatch:** `numerology-query.html` listed newer fees (`Rs. 9,100 / 31,000 / 51,000`), while `numerology-family.html` listed older fees (`Rs. 5,100 / 15,000 / 21,000`) and the `<select name="Horoscope">` dropdown inside `numerology-query.html` listed even older fees (`Rs. 4,100 / 10,000 / 16,000`). Used the latest published table from `numerology-query.html` as primary and preserved older rates/legacy bank accounts (UBI, Astalavista Technologies, Minds & Souls Rehabilitation) in `pricing/page.json` → `legacyArchiveNotes`.
   - **Telephone discrepancy:** `numerology-getintouch.html` listed `+91-33-4007 8889`, whereas `numerology-thankyou.html` listed `3299 2888`. Primary set to `+91-33-4007 8889` with legacy note preserved in `contact/page.json`.
   - **Typo in client name:** Preserved raw client name `BALA TECHNO SYNHETICS` verbatim to respect immutable business data; client can confirm if it should be `BALA TECHNO SYNTHETICS`.

5. **Implemented Native Antigravity Memory System:**
   - Created root `AGENTS.md` + `.agents/skills/project-memory/` (`SKILL.md` + `references/`).
   - Generated full completion report at `docs/content-refactoring-report.md`.

## 2026-11-27 — Zip Extraction, Git Init, Frontend Cleanup & 3-Color Palette Unification

### Decisions Made
1. **Repository & Git Hygiene:**
   - Extracted `.venv.zip` into the workspace root (`index.html`, `styles.css`, `script.js`, `numerologic-logo.jpeg`, `.venv/`).
   - Initialized Git (`git init`) and configured `.gitignore` to exclude `content/`, `.venv/`, `.venv.zip`, build artifacts, and OS/editor files per user request.
2. **Strict 3-Color (80/20) Design System:**
   - Anchored the entire UI to 3 colors derived from `numerologic-logo.jpeg`: **Forest Emerald** (~40%, `--emerald-50`–`--emerald-950`), **Warm Ivory** (~40%, `--ivory-50`–`--ivory-400`), and **Antique Gold** (~20%, `--gold-300`–`--gold-700`).
   - Eliminated yellow-green hue drift in light section backgrounds (`#d7e0d0`/`#e2e9db` → `#dce6df`/`#eaf0ec`), removed the 4th rogue red/salmon error hue (`#b4533c`/`#e49a85` → `--gold-700`/`--gold-300` paired with `⚠` cues), and unified Lo Shu preloader gold (`#e7c66f` → `--gold-300`).
   - Verified all 17 foreground/background pairings meet WCAG 2.1 AA (≥ 4.5:1), including splitting light-surface gold ink (`--gold-600: #805f14`) from dark-surface brand gold (`--gold-500: #c9a84c`).
3. **Codebase Refactoring & Accessibility:**
   - Removed ~500+ lines of dead CSS and trailing `!important` overrides; adopted `@layer reset, tokens, base, components, utilities` and `color-mix(in oklab, ...)`.
   - Fixed the invisible scrolled navbar bug by observing `#hero` with `IntersectionObserver` to toggle `.is-scrolled`.
   - Upgraded `index.html` and `script.js` with `<main>`, skip link, semantic `<button>` modal triggers, keyboard-operable reading cards, focus-trapped modal, `aria-invalid` form validation, and Forced Colors Mode support.
   - Flagged prototype placeholder email (`hello@numerologic.com`) vs. legacy business email (`abhhey@numerologic.co.in`) in `docs/codebase-audit.md` without overwriting pending client data.
4. **Documentation & Memory Map:**
   - Added `README.md`, `docs/color-palette.md`, `docs/codebase-audit.md`, and `.agents/skills/project-memory/references/design-system.md`.
5. **Migration to React + TypeScript + Vite Multi-Page Application:**
   - Converted the cleaned static landing page into a scalable React 19 + TypeScript + Vite 6 + React Router v7 project at the repository root.
   - Split CSS into `src/styles/tokens.css`, `src/styles/global.css`, and `src/styles/home.css` preserving all `@layer` rules and the 3-color palette.
   - Built shared layout shell (`RootLayout`, `Preloader`, `Navbar`, `Footer`, `Modal` + `ModalContext`), 7 modular Home sections under `src/pages/home/`, and typed route stubs in `src/App.tsx` (`/services`, `/services/:slug`, `/pricing`, `/contact`, `/blog`, `/blog/:slug`, and 404) ready for future pages.
6. **Implemented Interactive Numbers (`/numbers`) & Vertical-Scroll Services (`/services`) Pages:**
   - Embedded page content directly inside the React components (no separate `numbersData.ts` / `servicesData.ts` files per user preference).
   - Built shared interactive `NumberBar` with archetype hover hints, keyboard arrow navigation, Home navigation mode (`/numbers?n=X`), and Numbers selector mode.
   - Built `NumbersPage` with the exact `1 → N → M → 1` deduplication state machine (Spotlight serves as Number 1 by default with `[2..9]` below; first change from `1` to `N` prepends Number 1 to show `[1..9]`; subsequent non-1 changes leave the list intact; returning to `1` resets to initial state).
   - Redesigned Home's `ReadingsSection` cards into a balanced 2 + 3 five-service grid (keeping the original heading/description intact) linking to `/services#<slug>`, and synced `BookingSection`'s dropdown to the 5 flagship services + Allied Consultation with `?service=` query preselection.
   - Built a distinct `ServicesPage` featuring a top antique-gold scroll progress hairline, sticky left chapter rails, alternating 3-color surface chapters (Chaldean, Pythagorean dark showcase, Graphology, Vaastu, Baby Names + interactive 12-Rashi explorer, and all 13 Allied Consultations), with compositor-only native CSS scroll-driven animations (`animation-timeline: view()` + `scroll()`) and `IntersectionObserver` fallback.
   - Removed `AboutNoteSection` ("A Note From Abhhey"), `JournalSection`, and the `"HOW IT WORKS"` trigger from `NumerologySection`.
   - Split navigation cleanly: `Navbar` links jump to Home page sections (`NUMBERS` → `/#about`, `SERVICES` → `/#readings`, `BOOK A READING` → `/#booking`), while `Footer` `PAGES` links navigate directly to the pages (`Home` → `/`, `Numbers 1–9` → `/numbers`, `Services` → `/services`).
7. **Implemented API-Ready Pricing (`/pricing`) & Testimonials (`/testimonials`) Pages + Home Testimonials Preview:**
   - Designed a decoupled frontend CMS adapter (`src/services/contentClient.ts`) and React hooks (`usePricingCatalog`, `useTestimonialsCatalog` in `src/hooks/useContentResource.ts`) backed by `VITE_CMS_API_BASE_URL` (no backend API built yet). When unset, the app serves typed local seeds cleanly without network errors; when configured in the future, `GET /pricing` and `GET /testimonials` replace seed data with dynamic sorting, active/published filtering, numeric currency formatting, and automatic excerpt truncation for arbitrary-length testimonies.
   - Built `PricingPage` (`/pricing`) with an INR / USD / Both toggle, all 9 consultation fees across 3 categories preserved verbatim from `content/site/pricing/page.json`, the Mother & Child NGO funding pledge, and all 9 bank accounts across 2 beneficiary trusts inside searchable native `<details>` accordions with responsive container-query tables and copy-to-clipboard buttons. Kept zero dedicated Pricing component on Home, adding redirect links to `/pricing` in Navbar, Footer, Home `BookingSection` (intro CTA + inline dropdown link), Home `ReadingsSection`, `ServiceChapter` rails, and `ServicesPage` allied CTA.
   - Built `TestimonialsSection` directly above `BookingSection` on Home showing 3 featured testimonies with automatic word-boundary truncation (`getTestimonialExcerpt`) and `"Read full testimony"` deep-links to `/testimonials#<id>`, plus `TestimonialsPage` (`/testimonials`) featuring discipline filter pills, native `<details>` full-story expansion (auto-opened on deep-link), a clearly flagged demo-data preview notice (`isDemoData: true` with zero fabricated quotes attributed to real corporate clients), all 122 verified clients verbatim from `business-profile.json` with live search & A–Z filtering, and both *Hindustan Times* Aug 2007 press features.
   - Moved shared `.scroll-progress`, `.cms-notice`, and `.sr-only` rules into `src/styles/global.css` and updated `public/sitemap.xml` with `/pricing` and `/testimonials`.
8. **Viewport Framing, Frosted-Glass Navbar, Site-Wide Scroll Motion & First-Commit Readiness:**
   - Framed all 5 Home sections (`#hero`, `#about`, `#readings`, `#testimonials`, `#booking`) to fit cleanly in 1 exact viewport (`100svh`, verified at both `1440×900` and `1366×768` via Playwright) while flowing naturally on mobile/tablet (`<= 1024px`).
   - Upgraded the scrolled sticky navbar to translucent frosted glass (`52%` Forest Emerald tint + `backdrop-filter: blur(10px) saturate(160%)` + subtle text-shadow) and switched its Home activation trigger to `window.scrollY > 24` so Hero text never collides with a transparent navbar on initial scroll.
   - Unified compositor-only (`opacity` + `translateY`) scroll-appear animations across all pages via `RootLayout.tsx` + `src/styles/global.css`, removing duplicated per-page reveal CSS blocks.
   - Updated `README.md`, `.gitignore` (added `.env*` ignores), and project memory references ahead of the repository's initial Git commit.

## 2026-11-29 — Added Dedicated Privacy Policy (`/privacy`) & Terms of Service (`/terms`) Pages

### Decisions Made
1. **Newly Authored Legal Pages (Not Present in Legacy Archive):**
   - Verified `content/raw/` contained no Privacy Policy or Terms of Service pages. Authored full, tailored drafts for NUMEROLOGIC aligned with Indian data-protection principles (DPDP Act, 2023) and Kolkata, West Bengal jurisdiction, while strictly referencing verified business facts (founder identity, Kolkata Head Office, official emails, `"With Prior Appointment Only"`, and the Mother & Child NGO pledge).
   - Stored canonical JSON at `content/site/privacy/page.json` and `content/site/terms/page.json` (`dataPolicy: "new-legal-draft"`, `pendingClientReview: true`, `sourceFiles: []`) and registered both in `content/site/sitemap.json`.
2. **Frontend Implementation & Footer Navigation:**
   - Added `ROUTES.privacy` (`/privacy`) and `ROUTES.terms` (`/terms`) in `src/router/routes.ts` and `src/App.tsx`.
   - Built `src/data/legalData.ts`, `src/pages/LegalPage.tsx`, and `src/styles/legal.css` using the 3-color design system with a dark emerald hero, Privacy ↔ Terms switcher, draft review notice banner, sticky Table of Contents, numbered anchor sections, and Head Office contact card.
   - Upgraded `Footer.tsx` `PRIVACY` and `TERMS` controls from modal buttons to direct `<Link>` routes and added `/privacy` and `/terms` to `public/sitemap.xml`.
3. **Documentation & Memory Maintenance:**
   - Created `docs/legal-pages.md` with full coverage summary and a pre-launch client legal review checklist; updated `README.md` and `.agents/skills/project-memory/references/`.
4. **Retired Graphology from Active Business Roster (Per User Instruction):**
   - Removed Graphology / Handwriting Analysis from `ServicesPage` (now 4 core chapters `01–04` + `05` Allied with 12 consultations), Home `ReadingsSection` (balanced 2×2 four-service grid), `BookingSection` dropdown, `PricingPage` (removed `Signature Analysis` and renamed category 2 to `Vaastu Consultations`), `TestimonialsPage` demo seed (`sample-graphology-signature`), `LegalPage` (`/privacy` & `/terms`), `index.html`, `public/sitemap.xml`, `public/site.webmanifest`, and canonical `content/site/` JSON files (deleted `content/site/services/graphology/`). Legacy archive files under `content/raw/` remain untouched.

## 2026-11-30 — Codebase Optimization, Feature-Folder Remodeling & Documentation Rewrite

### Decisions Made
1. **Dead Code Elimination:**
   - Removed the completely unused legacy Modal stack (`src/context/ModalContext.tsx`, `src/components/ui/Modal.tsx`, `ModalKey`, `MODAL_CONTENT`, `.modal*` CSS, and `ModalProvider` in `App.tsx`) after Privacy and Terms moved to dedicated routes.
   - Removed unused frontend bank-transfer DTOs (`BankAccount`, `PaymentBeneficiary`, `paymentInstructions`, `beneficiaries`) from `types/index.ts`, `pricingData.ts`, and `contentClient.ts` while keeping archival accounts untouched in `content/site/pricing/page.json`.
   - Removed dead CSS classes (`services.css` `.service-chapter--dark*`, `.service-chapter--tint`, `.vibration-grid--dark*`, `.prep-steps`; `home.css` redundant `.service-card` / `.service-card--featured` split).
2. **Shared Primitives & Hook Deduplication (Zero Visual Change):**
   - Created `src/components/ui/PageHero.tsx` (`.page-hero`), `PageClosingCta.tsx` (`.page-cta`), `SpotlightCard.tsx` (+ `src/styles/spotlight.css`), `BrandMark.tsx`, `src/hooks/useSlidingPill.ts`, and `src/utils/dom.ts`.
   - Unified all page reveal classes (`home-reveal`, `service-reveal`, `pricing-reveal`, `testimonial-reveal`) into a single `.scroll-reveal` selector observed once in `RootLayout.tsx`.
3. **Feature-Folder Remodeling (`src/pages/`):**
   - Remodeled multi-component pages into self-contained feature folders (`home/`, `numbers/`, `services/`, `pricing/`, `testimonials/`, `legal/`) each with an `index.tsx` entry, co-located subcomponents (split `CurrencyToggle`, `PricingCard`, `StoriesSection`, `ClienteleSection`), and co-located CSS (`rashi-explorer.css` split out from `services.css`), keeping single-file utility pages flat (`PlaceholderPage.tsx`, `NotFoundPage.tsx`).
   - Reduced production bundle from `97.85 kB` CSS / `406.04 kB` JS to `87.13 kB` CSS (`-10.72 kB`, `-11.0%`) and `399.22 kB` JS (`-6.82 kB`), verified with 6/6 Playwright visual and functional parity checks across 9 routes and 3 viewports (`1440×900`, `1366×768`, `393×852`).
4. **Fresh Documentation Suite:**
   - Replaced stale static-prototype reports (`docs/codebase-audit.md`, `docs/color-palette.md`, `docs/content-refactoring-report.md`, `docs/legal-pages.md`) with clean, up-to-date docs written from scratch: `README.md`, `docs/architecture.md`, `docs/design-system.md`, and `docs/content-and-legal.md`.
5. **Automated Test Suite (Vitest + Testing Library + Playwright Test):**
   - Adopted the industry-standard Testing Trophy: TypeScript strict static checks, 3 unit test files (`storage.test.ts`, `dataIntegrity.test.ts`, `contentClient.test.ts`), 8 React Testing Library component/integration files (`NumberBar`, `BookingSection`, `Footer`, `NumbersPage`, `PricingPage`, `TestimonialsPage`, `RashiExplorer`, `LegalPage`), and 2 Playwright E2E specs (`e2e/smoke.spec.ts`, `e2e/journeys.spec.ts`) — 65 passing tests wired to `npm run test:all`.
   - Caught and fixed a real runtime edge case in `ScrollProgress.tsx` (`typeof CSS.supports === 'function'` guard for non-standard/older DOM environments).
