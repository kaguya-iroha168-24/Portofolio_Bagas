# Design System Page Override — v2.2 Collapsible Speed-Dial & Full Optimization Audit

> **Status:** Active Master Override per PRD v2.2
> **Delta from v2.1:** Replaces wide horizontal mode switcher bar with a single-icon collapsible Speed-Dial FAB (`48×48px`) + full CPU/GPU/overlap/scroll/LCP audit.

## Speed-Dial FAB Contract (`BgModeSpeedDial`)
- **Closed (Default):** Single `48×48px` circular glass button (`bottom-5 right-5 z-40`) displaying ONLY the active mode icon (`Sparkles` for `Galaxy`, `Orbit` for `Warp`, `Moon` for `Calm`).
- **Expanded:** Opens 3 circular options **vertically upward** with compact label pills to the left (`Galaxy`, `Warp`, `Calm`).
- **Selection Behavior:** Switches mode immediately, auto-collapses menu, and morphs the single FAB icon via pop/rotate transition.
- **Accessibility:** `aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, `role="menuitemradio"`, `aria-checked`, closes on outside click or `Escape`.

## Anti-Overlap & Optimization Guardrails
- **Footer Clearance:** `sm:pr-24` on desktop (`>= 640px`) and `pb-24` on mobile (`< 640px`) guarantee 0% overlap with bottom-right FAB.
- **Toast Position:** Top-right (`top: 84px, right: 20px`) below sticky navbar, completely separated from bottom-right FAB.
- **Canvas Guards:** `DPR <= 2`, adaptive star counts, Page Visibility API pause (`document.hidden`), `{ passive: true }` listeners, `155ms` debounced `resize`.
- **Below-Fold Images:** `aspect-[16/10]` with native `loading="lazy"` to protect Hero LCP.
