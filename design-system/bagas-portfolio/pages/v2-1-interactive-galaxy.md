# Design System Page Override — v2.1 Interactive Cosmic Minimalist Edition

> **Status:** Active Master Override per PRD v2.1 (Interactive Galaxy & Tactile Micro-Interactions)
> **Style:** Deep Space `#050814` + Translucent Glass Surface `rgba(12, 18, 32, 0.76)` + Electric Cyan `#0EA5E9` / `#38BDF8`

## Global Layer Stack
- `z-0`: `<GalaxyBackground />` — Native HTML5 2D Canvas (`DPR <= 2`, adaptive 90–185 stars desktop / reduced mobile, pauses on `document.hidden`, 3 modes: `Galaxy`, `Warp`, `Calm` auto on `prefers-reduced-motion`).
- `z-10`: Single-page sections (`#home`, `#about`, `#skills`, `#projects`, `#testimonials`, `#contact`) + compact Footer.
- `z-40`: Minimal Sticky Glass Navbar (5 scroll-spy links + mobile drawer with `Unduh CV`) & Bottom-Right Floating Mode Switcher `[Galaxy | Warp | Calm]`.
- `z-50`: Top 2.5px Electric Cyan `<ScrollProgressBar />` + Accessible Modals (`ExperienceCvModal`, `ProjectDetailModal`).

## Tactile Micro-Interactions
- **Hero Name Sheen:** CSS gradient light sweep on hover.
- **Magnetic Pill Buttons:** 10–15% subtle cursor pull (`transform: translate3d`), disabled on touch & reduced motion.
- **Mouse-Tracking Spotlight Cards:** Direct DOM CSS custom properties (`--mx`, `--my`) — zero React re-renders.
- **3D Micro-Tilt:** ±5.5° perspective tilt on Project Showcase cards.
