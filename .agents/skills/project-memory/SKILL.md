---
name: project-memory
description: >-
  Persistent project memory system for the NUMEROLOGIC website refactoring project.
  Activate at the start of any task in this repository to load immutable business facts,
  refactored site architecture, pending client updates, and prior architectural decisions—and
  update the memory files whenever project structure, data, or decisions change.
---

# NUMEROLOGIC Project Memory Skill

This skill maintains durable, cross-session context for the **NUMEROLOGIC** refactoring project so every future agent session starts with full situational awareness.

## Memory Files (`references/`)

Read selectively based on the task (progressive disclosure):

1. **[MEMORY.md](./references/MEMORY.md)** — Always read first. High-level project status, active milestones, pending items, and directory map.
2. **[business-facts.md](./references/business-facts.md)** — Immutable business-specific facts (founder identity, timeline, NGO mission, clientele summary, press archive, current preserved contact & pricing data). Consult whenever touching brand copy, About/Clientele/Media, Contact, or Pricing.
3. **[site-architecture.md](./references/site-architecture.md)** — Complete refactored web route structure, `content/site/` folder layout, JSON schema conventions, and raw-HTML-to-JSON mapping. Consult whenever adding pages, building frontend routes, or modifying content schemas.
4. **[design-system.md](./references/design-system.md)** — Unified 3-color (80/20) palette tokens, WCAG contrast guarantees, CSS `@layer` architecture, and frontend accessibility conventions. Consult before styling or building UI components.
5. **[decisions.md](./references/decisions.md)** — Chronological log of architectural decisions, rationale, legacy discrepancies discovered, and open action items.

## Operating Procedure

### 1. Load Context (Start of Session / Task)
1. Read `references/MEMORY.md`.
2. Read whichever additional reference files match your current task (`business-facts.md`, `site-architecture.md`, `decisions.md`).
3. Verify `content/site/sitemap.json` if adding or renaming routes.

### 2. Preserve Data Integrity (During Work)
- Keep `content/raw/` untouched.
- Never alter verified business facts without explicit user confirmation.
- Keep `content/site/_shared/business-profile.json` and any mirrored references in sync (e.g., clientele list).
- Maintain `dataPolicy` and `pendingClientUpdate` flags accurately on every JSON file.

### 3. Record Updates (End of Milestone)
Whenever you complete a meaningful task (e.g., frontend scaffold, updating Contact/Pricing with new user data, adding new blog posts, changing schemas):
1. Update the **Current Status** and **Pending Items** sections in `references/MEMORY.md`.
2. Append a dated entry to `references/decisions.md` describing what changed and why.
3. Update `references/business-facts.md` or `references/site-architecture.md` if factual data or routes changed.
4. Keep each memory file concise, factual, and free of stale contradictions.
