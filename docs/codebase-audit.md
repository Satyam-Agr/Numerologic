# NUMEROLOGIC — Codebase Audit & Cleanup Report

> **Date:** 2026-11-27  
> **Scope:** Extracted frontend prototype (`index.html`, `styles.css`, `script.js`, `numerologic-logo.jpeg`)

---

## 1. Summary of Improvements

| Area | Before | After |
| :--- | :--- | :--- |
| **`styles.css` size** | 1,374 lines (with ~500+ lines of dead code & trailing `!important` overrides) | 759 lines, organized with `@layer reset, tokens, base, components, utilities` |
| **Color consistency** | 12+ drifted tokens + 25+ hardcoded hex/rgba values + 4th rogue red/salmon hue | Strict 3-color system (Forest Emerald, Warm Ivory, Antique Gold) with Tier 1 & Tier 2 tokens |
| **WCAG Contrast** | Multiple AA failures (`1.96:1` gold on cream, `2.45:1` muted text, `2.6:1` footer links) | All 17 text/surface pairings verified ≥ 4.5:1 (WCAG AA/AAA) |
| **Navbar readability** | Fixed transparent navbar had no scroll handler → white text became invisible on light sections | `IntersectionObserver` toggles `.is-scrolled` with dark emerald glass backdrop |
| **Accessibility** | Missing `<main>`, skip link, `:focus-visible`, `aria-expanded`, `aria-invalid`, modal focus trap; clickable `<div>` cards | Full semantic landmarks, keyboard-operable cards, focus-trapped modal, `⚠`/`✓` status cues, Forced Colors Mode |
| **JavaScript structure** | Global variables, two separate `DOMContentLoaded` blocks, missing null guards | Single strict IIFE with modular `init*()` functions and defensive DOM guards |

---

## 2. Detailed Fixes by File

### `index.html`
- Added `<meta name="description">`, `<a class="skip-link">`, and `<main id="main-content">` landmark.
- Removed unused animation classes and attributes (`reveal-text`, `reveal-line`, `data-delay`, `scroll-reveal`, `data-stagger`, `magnetic-btn`, `tilt-card`, `data-parallax`, `.hero__scroll-indicator`).
- Replaced `<a href="#" data-modal="...">` triggers with semantic `<button type="button" data-modal="...">` controls so opening modals no longer mutates the URL hash.
- Made `.reading-card` elements keyboard-accessible (`role="button" tabindex="0"` + `data-reading` attribute).
- Added explicit `width`/`height` attributes on logo images and `fetchpriority="high"` on the hero emblem to prevent Cumulative Layout Shift (CLS).
- Fixed footer heading hierarchy (`<h4>` → `<h3>`) and added `rel="noopener noreferrer"` on external links.
- Added `aria-expanded="false"` and `aria-controls="navMenu"` to `#hamburger`, and `aria-hidden="true"` to decorative SVG and Lo Shu elements.
- Moved `<script src="script.js" defer></script>` to deferred loading.

### `styles.css`
- Removed ~500+ lines of dead CSS: unused `.custom-cursor*`, old `.preloader__*` spinner rules, old `.badge__*` mandala SVG rules, `.scroll-reveal`/`.reveal-text`, `.hero__scroll-indicator`, and the trailing `* { animation: none !important; transition: none !important; }` sledgehammer.
- Adopted `@layer reset, tokens, base, components, utilities` and replaced the wildcard margin/padding reset with element-scoped resets.
- Implemented the two-tier 3-color design token architecture and replaced all hardcoded `rgba(...)` values with `color-mix(in oklab, ...)`.
- Added `:focus-visible` outlines, logical properties (`margin-inline`, `padding-inline`, `border-block-*`), `:not(:disabled)` button hover guard, `@media (prefers-reduced-motion: reduce)`, and `@media (forced-colors: active)`.

### `script.js`
- Wrapped all logic in an IIFE (`'use strict'`) to avoid polluting the global `window` scope.
- Consolidated duplicate `DOMContentLoaded` listeners into modular initializers (`initPreloader`, `initNavbar`, `initReadingCards`, `initBookingForm`, `initNewsletterForm`, `initModal`, `initFooterYear`).
- Added `IntersectionObserver` on `#hero` to toggle `.is-scrolled` on `#navbar`.
- Added keyboard support (`Enter`/`Space`) for `.reading-card` preselection and replaced deprecated `window.pageYOffset` with `scrollIntoView`.
- Added `Escape` key closing and `aria-expanded` synchronization for the mobile navigation drawer.
- Added `Tab` / `Shift+Tab` focus trapping inside `#modal` and safe focus restoration on close.
- Added `aria-invalid` management (cleared automatically on input) and explicit `⚠` / `✓` status prefixes so form feedback never relies on color alone.

---

## 3. Open Items / Notes for Next Iteration

- **Contact Email Placeholder:** The prototype footer currently links to `mailto:hello@numerologic.com`, whereas the legacy business profile lists `abhhey@numerologic.co.in` and `numerologic@gmail.com` (currently `pendingClientUpdate: true`). Update once the client confirms final contact details.
- **Full Content Integration:** The refactored structured JSON pages in `content/site/` (5 core services, Pricing, Contact, and 7 Blog posts) can be integrated when expanding from this single-page landing prototype into the full multi-page site.
