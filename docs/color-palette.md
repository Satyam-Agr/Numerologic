# NUMEROLOGIC — Color Palette & Token Specification

> **Architecture:** Strict 3-Color System (80% Foundation / 20% Accent)  
> **Source of Truth:** `styles.css` (`@layer tokens`)  
> **Brand Anchor:** `numerologic-logo.jpeg` (Deep Forest Emerald & Lustrous Antique Gold)

---

## 1. Executive Summary & 80 / 20 Distribution

Every surface, text color, border, shadow, and interactive state across the site is derived from **three core colors** and their controlled tonal scales—eliminating hue drift and rogue hardcoded colors:

| Role | Color Family | Visual Share | Primary Purpose |
| :--- | :--- | :---: | :--- |
| **Color 1 (Primary Foundation)** | **Forest Emerald** (`~150°`) | **~40%** | Dark hero/footer/CTA surfaces, primary & body ink on light surfaces, subtle emerald-tinted section bands |
| **Color 2 (Secondary Foundation)** | **Warm Ivory** (`~40°`) | **~40%** | Primary light page canvas, elevated card backgrounds, readable light ink on dark emerald surfaces |
| **Color 3 (Accent)** | **Antique Gold** (`~43°`) | **~20%** | Primary CTAs, italic emphasis, section kickers, Lo Shu grid, decorative rings, borders, focus rings & validation cues |

*(Colors 1 + 2 handle **80%** of the visual canvas and typography; Color 3 handles the remaining **20%** of focal accents and interactive cues.)*

---

## 2. Audit of Previous Color Issues (Before Cleanup)

Before refactoring `styles.css`, the stylesheet had **4 major color inconsistencies**:

1. **Hue Drift in Light Surfaces:** `--sage` (`#d7e0d0`, hue `94°`) and `--sage-light` (`#e2e9db`, hue `90°`) drifted into yellow-green olive instead of staying anchored to the logo's `150°` emerald hue.
2. **Rogue 4th Hue & Hardcoded Values:**
   - Form errors introduced an unrelated brick-red/salmon 4th hue (`#b4533c` and `#e49a85`).
   - The Lo Shu preloader used a different, hardcoded gold (`#e7c66f` and `rgba(220, 180, 79, ...)`).
   - Over 25 hardcoded `rgba(...)` values bypassed `:root` tokens.
3. **Unused Tokens:** `--mid-green` (`#1a3d2a`) and `--cream-light` (`#f4f0e8`) were declared but never referenced.
4. **WCAG 2.1 AA Contrast Failures:**
   - `--gold` (`#c9a84c`) on `--cream` (`#f0ebe1`) had a contrast ratio of **1.96:1** (fails 4.5:1 AA).
   - `--muted` (`#8a9a8e`) on `--cream` (`#f0ebe1`) had a contrast ratio of **2.45:1** (fails 4.5:1 AA).
   - `rgba(255, 255, 255, 0.35)` on `--dark-green` (`#0f2b1c`) had a contrast ratio of **~2.6:1** (fails 4.5:1 AA).

---

## 3. Tier 1 — Primitive Color Scales

### Color 1: Forest Emerald (~40%)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--emerald-950` | `#0a1f14` | Deepest shadow tint |
| `--emerald-900` | `#0f2b1c` | **Anchor Dark Surface** (Hero, Preloader, About visual panel, CTA, Footer, Scrolled Navbar) |
| `--emerald-800` | `#163b28` | Elevated dark surface |
| `--emerald-700` | `#1b4332` | **Primary Ink on Light** (Headings, labels, strong copy) |
| `--emerald-600` | `#2d5542` | Active/strong structural accents |
| `--emerald-500` | `#425c4e` | **Body Text Ink on Light** |
| `--emerald-400` | `#577163` | **Muted Metadata Ink on Light** (Dates, categories) |
| `--emerald-200` | `#c5d4cb` | Subtle borders & dividers on light surfaces |
| `--emerald-100` | `#dce6df` | **Soft Emerald Tint Surface** (Readings section) |
| `--emerald-50` | `#eaf0ec` | **Lightest Emerald Tint Surface** (Booking section) |

### Color 2: Warm Ivory (~40%)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--ivory-50` | `#fcfaf6` | **Elevated Card Surface** (Reading cards, Booking form) & Primary Ink on Dark |
| `--ivory-100` | `#f3eee4` | **Primary Light Canvas** (Body, Numerology, About copy, Journal, Modal) |
| `--ivory-200` | `#e5ddd0` | Subtle warm divider |
| `--ivory-300` | `#cbc1b0` | **Muted Ink on Dark** (Hero subcopy, CTA copy, footer links, navbar subtitle) |
| `--ivory-400` | `#a89f8f` | **Subtle Ink on Dark** (Footer copyright, placeholders, decorative SVG ring text) |

### Color 3: Antique Gold (~20%)
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--gold-300` | `#e2c572` | Luminous gold (Lo Shu grid, dark-surface hover & dark-surface alert ink) |
| `--gold-400` | `#d4b65c` | Interactive hover state for gold CTA buttons |
| `--gold-500` | `#c9a84c` | **Primary Brand Gold** (CTAs, hero italics, dark-surface kickers, decorative rings, underlines) |
| `--gold-600` | `#805f14` | **Accessible Burnished Gold Ink on Light** (Light-surface italics, kickers, card numbers, arrows) |
| `--gold-700` | `#664a0d` | **Deep Antique Gold** (Light-surface validation error text & invalid field borders, paired with `⚠`) |

---

## 4. Tier 2 — Semantic Token Mapping

Components never reference raw hex values; they consume semantic tokens:

- **Surfaces:** `--surface-dark`, `--surface-dark-elevated`, `--surface-light`, `--surface-tint`, `--surface-tint-soft`, `--surface-card`
- **Ink:** `--ink-primary`, `--ink-secondary`, `--ink-muted`, `--ink-on-dark`, `--ink-on-dark-muted`, `--ink-on-dark-subtle`
- **Accents & States:** `--accent-primary`, `--accent-hover`, `--accent-bright`, `--accent-ink-light`, `--accent-alert-light`, `--accent-alert-dark`
- **Borders & Shadows:** `--border-subtle`, `--border-strong`, `--border-on-dark`, `--border-accent`, `--shadow-elevated`, `--shadow-nav`

Dynamic translucent overlays (such as the scrolled navbar, modal backdrop, and decorative borders) are computed via `color-mix(in oklab, var(--token) <percent>, transparent)` so they stay strictly within the 3-color palette without introducing hue shifts.

---

## 5. WCAG 2.1 Contrast Verification Matrix

All foreground/background text pairings meet or exceed **WCAG 2.1 AA (4.5:1)** for normal text:

| Foreground | Background | Ratio | Standard |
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

## 6. Usage Rules for Future Pages

1. **Never introduce a 4th hue.** Use `--gold-700` (on light) or `--gold-300` (on dark) paired with `⚠` / `✓` iconography and bold weight for validation/status states (WCAG 1.4.1 — never rely on color alone).
2. **Split light vs. dark gold ink:** Always use `--accent-primary` (`--gold-500`) on dark emerald surfaces, and `--accent-ink-light` (`--gold-600`) for text/labels/italics on ivory or soft-emerald surfaces.
3. **Keep alpha mixing in `oklab`:** Always use `color-mix(in oklab, ...)` rather than `in oklch` when blending toward transparent or neutral colors.
4. **Preserve Forced Colors Mode:** Keep the `@media (forced-colors: active)` rules intact so Windows High Contrast users retain clear component boundaries and focus rings.
