# NUMEROLOGIC — Content Layer, Business Boundaries & Legal Checklist

This document summarizes the canonical structured content layer (`content/site/`), immutable business facts preserved from the legacy site (`content/raw/`), known legacy discrepancies, and the pre-launch review checklist for `/privacy` and `/terms`.

---

## 1. Content Directory Boundaries

| Directory | Git Status | Policy |
| :--- | :--- | :--- |
| `content/raw/` | Git-ignored | **Read-only legacy archive** (26 original HTML pages + archival images/SWFs from `www.numerologic.co.in`). Never edit or delete. |
| `content/site/` | Git-ignored | **Canonical structured JSON layer** mirroring the refactored route tree (`content/site/sitemap.json`). |
| `src/data/` | Tracked in Git | Strongly typed frontend datasets consumed directly by the React application and `contentClient.ts` seed fallbacks. |

### Canonical JSON Route Tree (`content/site/`)

- **Shared:** `_shared/site-config.json`, `_shared/business-profile.json`, `sitemap.json`
- **Core Pages:** `home/page.json`, `services/page.json`, `services/{indian-numerology,western-numerology,vaastu-shastra,baby-names}/page.json`
- **Transactional (Pending Client Update):** `pricing/page.json`, `contact/page.json` (`pendingClientUpdate: true`)
- **Legal (Pending Client Review):** `privacy/page.json`, `terms/page.json` (`pendingClientReview: true`)
- **Blog & Archive (7 structured posts):** `blog/page.json` plus `lucky-business-numbers`, `meaning-of-alphabets`, `marital-happiness-numerology`, `good-and-bad-effects-of-numbers`, `business-partnerships-compatibility` (45 normalized pairs), `founder-story-and-clientele`, and `news-and-media`.

*(Graphology was retired from the active service portfolio on 2026-11-29; its original HTML files remain preserved inside read-only `content/raw/`.)*

---

## 2. Immutable Business Data

The following verified business facts must never be invented, altered, or silently dropped unless explicitly instructed by the client:

1. **Identity & Origins:** `NUMEROLOGIC` (`www.numerologic.co.in`), led by **Dr. Abhaey A Kripalani (alias Abhhey Kripallani)**; `ASTROGUIDANCE` founded **August 10, 1997** (New Market, Kolkata); `NUMEROLOGIC` launched **1999** (name harmonized from Ajay Kripalani to Abhey Kripallani).
2. **Social Welfare Mission:** 100% of proceeds generated from NUMEROLOGIC support the special residential-cum-day-care school **“MOTHER AND CHILD”**, operated by **MOTHER AND CHILD WELFARE AND RESEARCH FOUNDATION INDIA** (`http://www.motherandchildschool.com`).
3. **Verified Clientele Roster:** All **122 named corporate and prominent clients** (`A & B CORP` through `ZUMURUDA (DUBAI)`) preserved verbatim in `src/data/testimonialsData.ts` and `content/site/_shared/business-profile.json`.
4. **Press Archive:** *Hindustan Times* features from **Sunday, August 12, 2007** and **Tuesday, August 27, 2007**.
5. **Contact & Consultation Policy:** `"With Prior Appointment Only"`, Kolkata Head Office (`"Kripalani House"`, Middleton Row, Kolkata 700 071), Branch Office (`"Mother and Child House"`, Garia, Kolkata 700 153), international offices (Canada, UAE, UK), official emails (`abhhey@numerologic.co.in`, `numerologic@gmail.com`), and Instagram (`https://www.instagram.com/numerologic.in/`).
6. **Pricing Archive:** Active frontend displays the 8 consultation packages across 3 categories (Numerology Consultations, Vaastu Consultations, Astrology & Horoscope Reports); bank-transfer account details were removed from the public frontend per client direction while remaining archived in `content/site/pricing/page.json`.

---

## 3. Legacy Discrepancies Flagged for Client Confirmation

Preserved explicitly rather than guessed:

1. **Three Conflicting Legacy Fee Tables:** `numerology-query.html` (`Rs. 9,100 / 31,000 / 51,000`) is used as primary; older rates from `numerology-family.html` (`Rs. 5,100 / 15,000 / 21,000`) and the legacy dropdown (`Rs. 4,100 / 10,000 / 16,000`) remain logged in `content/site/pricing/page.json → legacyArchiveNotes`.
2. **Alternate Legacy Telephone:** `numerology-getintouch.html` listed `+91-33-4007 8889` (primary) while `numerology-thankyou.html` listed `3299 2888`.
3. **Client Spelling Check:** `BALA TECHNO SYNHETICS` is preserved verbatim from `numerology-clientale.html`; confirm with the client before changing to `BALA TECHNO SYNTHETICS`.

---

## 4. Legal Pages (`/privacy` & `/terms`) Pre-Launch Checklist

The original `www.numerologic.co.in` archive contained no Privacy Policy or Terms of Service. Tailored drafts aligned with India's **Digital Personal Data Protection Act, 2023** and **Kolkata, West Bengal** jurisdiction are live at `/privacy` and `/terms` (`src/data/legalData.ts`, `src/pages/legal/index.tsx`) with a visible draft review banner (`pendingClientReview: true`).

Before launch, complete the following items and flip `pendingClientReview` to `false`:

- [ ] Confirm final official email(s), phone numbers, and Kolkata office address once Contact details are finalized.
- [ ] Review consultation disclaimer, non-refundability once analysis begins, and 24-hour rescheduling policy with Dr. Abhaey A Kripalani / legal counsel.
- [ ] If a third-party form handler, CMS dashboard, analytics provider, or payment gateway (e.g., Razorpay, Stripe, PayPal) is connected, update Privacy Policy Sections 4 & 5 to name those processors.
- [ ] Update `lastUpdated` and `effectiveDateLabel` in `content/site/privacy/page.json`, `content/site/terms/page.json`, and `src/data/legalData.ts`, then set `pendingClientReview: false`.
