# NUMEROLOGIC — Design System & Accessibility Specification

Every surface, ink token, border, shadow, and interactive state across **NUMEROLOGIC** adheres to a strict **3-color (80/20)** palette derived from the brand emblem (`public/numerologic-logo.jpeg`), implemented with layered modern CSS (`src/styles/tokens.css`).

---

## 1. Strict 3-Color Palette (80 / 20 Distribution)

| Role | Color Family | Visual Share | Primary Purpose |
| :--- | :--- | :---: | :--- |
| **Color 1 — Primary Foundation** | **Forest Emerald** (`~150°`) | **~40%** | Dark heroes, footer, closing CTAs, preloader, primary & body ink on light canvases, soft emerald tinted section bands |
| **Color 2 — Secondary Foundation** | **Warm Ivory** (`~40°`) | **~40%** | Primary light canvas, elevated cards, booking form, readable ink on dark emerald surfaces |
| **Color 3 — Accent** | **Antique Gold** (`~43°`) | **~20%** | Primary CTAs, italic emphasis, section kickers, Lo Shu grid, rings, underlines, focus rings, and alert cues |

### Tier 1 Primitive Scales (`src/styles/tokens.css`)

| Family | Token | Hex | Usage |
| :--- | :--- | :---: | :--- |
| **Forest Emerald** | `--emerald-950` | `#0a1f14` | Deepest shadow tint |
| | `--emerald-900` | `#0f2b1c` | Anchor dark surface (heroes, footer, CTA, scrolled glass nav base) |
| | `--emerald-800` | `#163b28` | Elevated dark surface (pricing CTA band, currency track, pledge quote) |
| | `--emerald-700` | `#1b4332` | Primary headings & strong ink on light canvases |
| | `--emerald-600` | `#2d5542` | Strong borders & input focus anchors |
| | `--emerald-500` | `#425c4e` | Body text ink on light canvases |
| | `--emerald-400` | `#577163` | Muted metadata ink on light canvases |
| | `--emerald-200` | `#c5d4cb` | Subtle borders & dividers on light surfaces |
| | `--emerald-100` | `#dce6df` | Soft emerald band (Home Readings, Pricing Intro, Testimonials Clientele) |
| | `--emerald-50` | `#eaf0ec` | Lightest emerald band (Home Booking, alternating Services chapters) |
| **Warm Ivory** | `--ivory-50` | `#fcfaf6` | Elevated card canvas & primary ink on dark surfaces |
| | `--ivory-100` | `#f3eee4` | Primary light page canvas |
| | `--ivory-200` | `#e5ddd0` | Warm hairline divider |
| | `--ivory-300` | `#cbc1b0` | Muted ink on dark surfaces |
| | `--ivory-400` | `#a89f8f` | Subtle ink on dark surfaces |
| **Antique Gold** | `--gold-300` | `#e2c572` | Luminous gold (Lo Shu grid, dark-surface hover & dark-surface alert ink) |
| | `--gold-400` | `#d4b65c` | Hover state for gold CTA buttons |
| | `--gold-500` | `#c9a84c` | Primary brand gold on dark surfaces & decorative borders |
| | `--gold-600` | `#805f14` | Accessible burnished gold ink on light surfaces (≥ 4.5:1 AA) |
| | `--gold-700` | `#664a0d` | Deep antique gold for light-surface alerts/invalid cues (paired with `⚠`) |

### Tier 2 Semantic Tokens

Components never hardcode hex or `rgba(...)` values. They reference semantic tokens (`--surface-*`, `--ink-*`, `--accent-*`, `--border-*`, `--shadow-*`) and compute translucent layers strictly via `color-mix(in oklab, var(--token) <percent>, transparent)`.

---

## 2. WCAG 2.1 AA Contrast Matrix

All 17 text/surface pairings meet or exceed **WCAG 2.1 AA (4.5:1)** for normal body text:

| Foreground | Background | Ratio | Grade |
| :--- | :--- | :---: | :---: |
| `--ivory-50` (`#fcfaf6`) | `--emerald-900` (`#0f2b1c`) | **14.57:1** | AAA |
| `--emerald-700` (`#1b4332`) | `--ivory-100` (`#f3eee4`) | **9.58:1** | AAA |
| `--gold-300` (`#e2c572`) | `--emerald-900` (`#0f2b1c`) | **9.01:1** | AAA |
| `--emerald-700` (`#1b4332`) | `--emerald-100` (`#dce6df`) | **8.67:1** | AAA |
| `--ivory-300` (`#cbc1b0`) | `--emerald-900` (`#0f2b1c`) | **8.53:1** | AAA |
| `--gold-700` (`#664a0d`) | `--ivory-50` (`#fcfaf6`) | **7.90:1** | AAA |
| `--gold-700` (`#664a0d`) | `--ivory-100` (`#f3eee4`) | **7.12:1** | AAA |
| `--gold-500` (`#c9a84c`) | `--emerald-900` (`#0f2b1c`) | **6.65:1** | AA+ |
| `--emerald-900` (`#0f2b1c`) | `--gold-500` (`#c9a84c`) | **6.65:1** | AA+ |
| `--emerald-500` (`#425c4e`) | `--ivory-100` (`#f3eee4`) | **6.32:1** | AA+ |
| `--ivory-400` (`#a89f8f`) | `--emerald-900` (`#0f2b1c`) | **5.80:1** | AA |
| `--emerald-500` (`#425c4e`) | `--emerald-100` (`#dce6df`) | **5.72:1** | AA |
| `--gold-600` (`#805f14`) | `--ivory-50` (`#fcfaf6`) | **5.65:1** | AA |
| `--gold-600` (`#805f14`) | `--emerald-50` (`#eaf0ec`) | **5.10:1** | AA |
| `--gold-600` (`#805f14`) | `--ivory-100` (`#f3eee4`) | **5.09:1** | AA |
| `--gold-600` (`#805f14`) | `--emerald-100` (`#dce6df`) | **4.61:1** | AA |
| `--emerald-400` (`#577163`) | `--ivory-100` (`#f3eee4`) | **4.60:1** | AA |

---

## 3. CSS Cascade & Typography

- **Layer Order (`src/styles/global.css`):** `@layer reset, tokens, base, components, utilities;`
  - Responsive overrides (`@media (max-width: ...)`), `forced-colors: active`, and helper classes live in `@layer utilities` so they predictably outrank component rules without `!important`.
- **Typography:** `'Lucida Fax', 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif` (`--font-serif`), fluid headings via `clamp(...)`, and uppercase wide-tracked editorial kickers (`0.16em–0.22em`).
- **Max Content Width:** `1200px` (`--max-width`) with `3rem` desktop inline gutters and `1.25rem` mobile gutters.

---

## 4. Layout Rhythm, Navbar & Motion Specs

- **Desktop Home Framing (`> 1024px`):** All five Home sections (`#hero`, `#about`, `#readings`, `#testimonials`, `#booking`) are framed to `min-height: 100svh` so each band fits cleanly in one viewport on both `1440×900` and `1366×768` screens, flowing naturally (`min-height: auto`) below `1024px`.
- **Frosted-Glass Sticky Navbar:** Activates past `window.scrollY > 24px` on Home (always active on subpages) with `52%` Forest Emerald tint (`color-mix(in oklab, var(--surface-dark) 52%, transparent)`), `backdrop-filter: blur(10px) saturate(160%)`, subtle bottom highlight, and legible text shadow.
- **Unified Scroll-Appear Motion:** Elements carrying `.scroll-reveal` animate strictly on compositor properties (`opacity` and `translateY(22px) → 0`, `620ms var(--ease-calm)`) with optional `--reveal-delay` staggering. Card hover transitions explicitly override stagger delay so hover lifts remain instantaneous.
- **Native Progressive Enhancements:**
  - `ScrollProgress` uses `@supports (animation-timeline: scroll())` with a JS scroll fallback.
  - Services chapter dividers use `@supports (animation-timeline: view())` for scale-X draw-in.
  - Expandable testimonial disclosures use native `<details>` with `::details-content` + `interpolate-size: allow-keywords`.
  - Cards on Pricing and Testimonials use CSS Container Queries (`container-type: inline-size`) for narrow-column adaptation.

---

## 5. Accessibility Baseline

- **Non-color status cues (WCAG 1.4.1):** Form errors and confirmations pair gold tokens with `⚠` / `✓` prefixes and `aria-live="polite"`.
- **Keyboard & Focus:** Skip-to-content link, `<main id="main-content">` landmark, visible `:focus-visible` gold outlines, roving `tabIndex` + arrow keys on `NumberBar` and `ServiceHighlight` tablists, and `inert` on hidden spotlight panels.
- **Touch & Mobile Safety:** Minimum `44×44px` interactive tap targets, `1rem` (`16px`) mobile form inputs to prevent iOS Safari auto-zoom, and `env(safe-area-inset-top)` padding on mobile heroes.
- **User Preferences:** Every animation is gated behind `@media (prefers-reduced-motion: no-preference)`, and every component declares `@media (forced-colors: active)` borders for Windows High Contrast mode.
