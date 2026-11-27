# NUMEROLOGIC Project Rules & Context Protocol

This repository holds the refactored content and upcoming web application for **NUMEROLOGIC** (`www.numerologic.co.in`), the consultancy led by **Dr. Abhaey A Kripalani alias Abhhey Kripallani** in Kolkata, India.

## Mandatory Memory Protocol

Before planning or making changes in this repository, read the project memory skill and its master index:
1. `.agents/skills/project-memory/SKILL.md`
2. `.agents/skills/project-memory/references/MEMORY.md`

After completing any significant architectural change, content update, new page/feature, or client data update (especially to Contact or Pricing), **update the relevant files under `.agents/skills/project-memory/references/`** so future sessions always retain accurate context.

## Immutable Content Boundaries

- **`content/raw/` is read-only archive material.** Never edit or delete files in `content/raw/`.
- **`content/site/` is the canonical structured data layer**, mirroring the refactored website route tree (`content/site/sitemap.json`).
- **Business-specific data is sacred.** Never invent, alter, or silently drop founder credentials, origin dates (`ASTROGUIDANCE` Aug 10, 1997; `NUMEROLOGIC` 1999), the Mother & Child NGO mission, the 122-client list, Hindustan Times Aug 2007 media records, office addresses, phone/fax numbers, emails, consultation fees, or bank accounts unless explicitly instructed by the user.
- **Pending client updates:** `content/site/pricing/page.json` and `content/site/contact/page.json` intentionally retain existing legacy data (`pendingClientUpdate: true`) until the user supplies updated figures and contact details.
- **Generic editorial/article copy** (service explanations, blog guides, SEO metadata) may be enhanced and modernized freely while respecting authentic Numerology, Graphology, Vaastu, and Rashi traditions.
