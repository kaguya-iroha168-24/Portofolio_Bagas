# Design System Page Override — v2.3 Synced Bilingual Copywriting (Compact v2.2 Skills Kept)

> **Status:** Active Master Override
> **Notes:** Keeps the clean, compact 3-column Spotlight Glass Skills grid from v2.2 per user preference while preserving v2.3's 100% synced `ID | EN` copywriting dictionary, scroll-spy accuracy, `BlurFade` reduced-motion hydration safety, and specific role metadata on project cards.

## Skills Section (`#skills` — Restored v2.2 Compact Layout)
- **Filter Bar:** Centered glass pill with 4 concise tabs (`Semua | Frontend | Backend | Alat` / `All | Frontend | Backend | Tools`) and spring sliding highlight (`layoutId="skills-filter-pill"`).
- **Grid:** 3-column Spotlight Glass cards (`sm:grid-cols-2 lg:grid-cols-3`) with circular cyan icon, technology title, objective tier badge (`Core Stack`, `Production`, `Familiar` — zero `%`), 1-line bilingual usage summary, and subtle `2px` tier indicator bar.

## Copywriting & Synced Bilingual Contract (`content/i18n-v2.ts`)
- Single unified bilingual dictionary (`dict`, `tr()`) wired to compact `ID | EN` toggle pill in `SiteHeader` (`data-testid="lang-toggle"`).
- Default Indonesian (`id`) and toggled English (`en`) modes maintain 100% linguistic consistency across Navbar, Hero, About, Skills, Projects (`role · year` metadata), Testimonials, Contact, Modals, Footer, Toasts, and Speed-Dial ARIA labels.
