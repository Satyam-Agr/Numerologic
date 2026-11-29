# NUMEROLOGIC — Site Architecture & Content Schema

## Folder Structure = Refactored Web Route Tree

Every directory under `content/site/` mirrors its target URL path so any modern router (Next.js App Router, Astro, SvelteKit, Vite/React Router) maps 1-to-1 to the data files.

| Target Route | Data File | Page Type | Policy | Legacy Source HTML(s) |
| :--- | :--- | :--- | :--- | :--- |
| *(shared)* | `content/site/_shared/site-config.json` | shared | `preserved-business-data` | `index.html`, `numerology-aboutus.html`, `numerology-getintouch.html` |
| *(shared)* | `content/site/_shared/business-profile.json` | shared | `preserved-business-data` | `numerology-aboutus.html`, `numerology-clientale.html`, `numerology-media.html`, `numerology-query.html` |
| *(manifest)* | `content/site/sitemap.json` | manifest | — | All 26 legacy HTML files |
| `/` | `content/site/home/page.json` | `home` | `hybrid` | `index.html`, `numerology-aboutus.html` |
| `/services` | `content/site/services/page.json` | `services-index` | `hybrid` | `index.html`, `numerology-aboutus.html` |
| `/services/indian-numerology` | `content/site/services/indian-numerology/page.json` | `service` | `remodeled-editorial` | `numerology-india.html` |
| `/services/western-numerology` | `content/site/services/western-numerology/page.json` | `service` | `remodeled-editorial` | `numerology-western.html` |
| `/services/vaastu-shastra` | `content/site/services/vaastu-shastra/page.json` | `service` | `remodeled-editorial` | `vaastu-shastra-india01.html`, `02.html` |
| `/services/baby-names` | `content/site/services/baby-names/page.json` | `service` | `remodeled-editorial` | `numerology-babynames.html` |
| `/pricing` | `content/site/pricing/page.json` + `src/data/pricingData.ts` | `pricing` | `preserved-pending-client-update` (API-ready via `usePricingCatalog`) | `numerology-query.html`, `numerology-family.html`, `numerology-thankyou.html` |
| `/testimonials` | `content/site/_shared/business-profile.json` + `src/data/testimonialsData.ts` | `testimonials` | `hybrid` (sample demo quotes API-ready via `useTestimonialsCatalog` + immutable 122 clientele & press) | `numerology-clientale.html`, `numerology-media.html` |
| `/contact` | `content/site/contact/page.json` | `contact` | `preserved-pending-client-update` | `numerology-getintouch.html`, `numerology-thankyou.html` |
| `/blog` | `content/site/blog/page.json` | `blog-index` | `hybrid` | All 14 editorial/archive HTML pages |
| `/blog/lucky-business-numbers` | `content/site/blog/lucky-business-numbers/post.json` | `blog-post` | `remodeled-editorial` | `numerology-business.html` |
| `/blog/meaning-of-alphabets` | `content/site/blog/meaning-of-alphabets/post.json` | `blog-post` | `remodeled-editorial` | `numerology-alphabets.html` |
| `/blog/marital-happiness-numerology` | `content/site/blog/marital-happiness-numerology/post.json` | `blog-post` | `remodeled-editorial` | `numerology-marriage01.html`, `02.html` |
| `/blog/good-and-bad-effects-of-numbers` | `content/site/blog/good-and-bad-effects-of-numbers/post.json` | `blog-post` | `remodeled-editorial` | `numerology-goodbad01.html`, `02.html` |
| `/blog/business-partnerships-compatibility` | `content/site/blog/business-partnerships-compatibility/post.json` | `blog-post` | `remodeled-editorial` | `numerology-partnerships01.html` – `04.html` |
| `/blog/founder-story-and-clientele` | `content/site/blog/founder-story-and-clientele/post.json` | `blog-post` | `preserved-business-data` | `numerology-aboutus.html`, `numerology-clientale.html` |
| `/blog/news-and-media` | `content/site/blog/news-and-media/post.json` | `blog-post` | `preserved-business-data` | `numerology-media.html` |
| `/privacy` | `content/site/privacy/page.json` + `src/data/legalData.ts` | `legal` | `new-legal-draft` (`pendingClientReview: true`) | *(none — newly authored)* |
| `/terms` | `content/site/terms/page.json` + `src/data/legalData.ts` | `legal` | `new-legal-draft` (`pendingClientReview: true`) | *(none — newly authored)* |

## Common JSON Conventions

- Every page/post file includes: `schemaVersion`, `slug`, `route`, `pageType`, `dataPolicy`, `sourceFiles`, `seo` (`title`, `metaDescription`, `keywords`, `canonicalPath`), and structured domain blocks (`hero`/`header`, datasets, FAQs, `relatedLinks`, `cta`).
- All image references currently point to archived paths under `content/raw/numerologic/...`; when the frontend app is built, copy needed assets into `public/images/` and update asset path prefixes uniformly.
- `dataPolicy` values:
  - `preserved-business-data` — Immutable business facts
  - `preserved-pending-client-update` — Legacy data kept intact awaiting client replacement
  - `remodeled-editorial` — Generic articles enhanced & normalized
  - `hybrid` — Combines preserved business facts with enhanced editorial framing
  - `new-legal-draft` — Newly authored legal policy (not present in legacy archive) awaiting client/legal sign-off
