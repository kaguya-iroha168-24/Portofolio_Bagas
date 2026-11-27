# Design System Page Override — v2.0 Minimalist Dark Edition

> **Status:** Active Master Override per PRD v2.0 (UI Simplification & Styling Lock)
> **Style:** Minimalist Dark Obsidian + Electric Cyan, Centered Two-Tone Headings, Anti-Dashboard Bloat

## Locked Color Tokens
| Token | Value | Role |
|---|---|---|
| `--bg-canvas` | `#050811` | Main obsidian canvas |
| `--bg-surface` | `#0C1220` | Cards, modals, form card |
| `--bg-surface-hover` | `#111A2E` | Interactive card hover |
| `--bg-input` | `#060A14` | Form input fields |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Hairline borders |
| `--accent-primary` | `#0EA5E9` | Cyan highlight, CTAs, active tabs, icons |
| `--accent-soft` | `rgba(14, 165, 233, 0.12)` | Soft circular icon backdrop |
| `--text-primary` | `#F8FAFC` | Headings, name, strong labels (WCAG AAA) |
| `--text-secondary` | `#94A3B8` | Body copy, subtitles, metadata |

## Typography & Shape Rules
- **Font:** `Plus Jakarta Sans` (self-hosted via `@fontsource/plus-jakarta-sans`, zero CLS)
- **Section Headings:** Centered two-tone (`32px–40px`, `font-bold`): white first word + `#0EA5E9` second word (`About Me`, `My Skills`, `Project Showcase`, `Contact Me`)
- **Radii:** Pill (`rounded-full`) for CTAs & filter tabs; `rounded-2xl` (16px) for cards & modals; `rounded-xl` for form inputs.

## Anti-Patterns Enforced
- No KPI stat boxes or right-hand widget sidebar in Hero.
- No extra toggles/buttons cluttering the minimal 5-link Navbar.
- No subjective skill percentage bars (`95%`) — objective tiers only (`Core Stack`, `Proficient`, `Familiar`).
- No animated meteors or light beams crossing text.
- Only authentic 16:9 product UI screens for project thumbnails.
