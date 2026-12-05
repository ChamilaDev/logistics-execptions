# Driftwatch design system

Modern, calm, professional. Based on monday.com’s Vibe palette and type, softened: rounder corners, lighter borders, tinted status pills instead of solid blocks. Light and dark themes are equal citizens.

Tokens live in `design-system/globals.css` (Tailwind v4 + shadcn variables). Status colours live in `design-system/status.ts`.

## 1. Principles
1. **Calm surfaces, loud signals.** Neutral panels; colour is reserved for status, severity and the primary action.
2. **Soft, not flat.** 1px light borders + a faint shadow on cards. No heavy outlines, no gradients.
3. **Round, consistently.** Use the radius scale below. Never mix square and round in one component.
4. **One primary action per area.** Blue filled button; everything else secondary or ghost.
5. **Both themes, always.** Use tokens only, never hex in components.

## 2. Colour
| Role | Light | Dark | Tailwind |
|---|---|---|---|
| App background | #f3f5fa | #13152b | `bg-background` |
| Panel / card | #ffffff | #1c1f38 | `bg-panel` / `bg-card` |
| Raised (table head, inner box) | #f6f7fb | #262a47 | `bg-raised` |
| Hover | #eef0f6 | #2e3253 | `hover:bg-hover` |
| Border | #e4e7ef | #33375a | `border-border` |
| Input border | #d5d9e5 | #4b4f73 | `border-input` |
| Text | #323338 | #e1e3ea | `text-foreground` |
| Secondary text | #676879 | #a5a8b5 | `text-muted-foreground` |
| Primary (actions, links) | #0073ea | #0073ea | `bg-primary` |
| Primary soft (selected) | #e5f0ff | #1b3566 | `bg-primary-soft text-primary-text` |
| Brand (logo, AI) | #6161ff | #6161ff | `bg-brand`, `bg-brand-soft` |
| Danger text (timers, KPIs) | #c61111 | #ff8a9b | `text-danger-text` |
| Success text | #00854d | #4be0a0 | `text-success-text` |

### Status palette (soft pills)
| Tone | Light bg / text | Dark bg / text | Used for |
|---|---|---|---|
| red | #fbe4e8 / #c61111 | red 20% / #ff8a9b | Critical, Blocked, Delayed, At risk (account), Congested, Down |
| orange | #fff0d9 / #a35200 | orange 18% / #ffc27a | High, Working on it, At risk (shipment), Watch, Slow |
| yellow | #fff6cc / #7a5c00 | yellow 16% / #ffdd66 | Medium |
| green | #ddf7ea / #00703f | green 16% / #4be0a0 | Resolved, On track, Healthy, Flowing |
| blue | #dcebff / #0057b8 | blue 18% / #8dbbff | Recovering, Ready to run, Delivered |
| purple | #ede4fb / #5e35b1 | purple 22% / #c9a2f2 | Awaiting approval, Held |
| grey | #ecedf2 / #4b4e63 | grey 14% / #c3c6d4 | Needs owner, Low, Tracking silent |

Vivid colours (`bg-vivid-*`) are only for progress bars, dots, chart series and the thin group strip on tables — never behind text.

## 3. Typography
- **Headings:** Poppins 600. H1 28/36, H2 20/28, H3 16/24, letter-spacing −0.01em.
- **Body:** Figtree 400/500/600. Base 14/20, small 12/16.
- **KPI numbers:** Poppins 600, 24–32px.
- **IDs and codes** (INC-3112, MSKU 771204-3): Roboto Mono 12.5px or Figtree 600.
- Sentence case everywhere. No ALL CAPS except tiny table headers if needed.

## 4. Radius, spacing, elevation
| Token | Value | Use |
|---|---|---|
| `rounded-sm` | 8px | status pills, small boxes |
| `rounded-md` | 10px | buttons, inputs, selects, icon buttons, segmented control |
| `rounded-lg` | 12px | tables, inner boxes (`bg-raised`), dropdowns |
| `rounded-xl` | 16px | cards, dialogs, sheets |
| `rounded-2xl` | 24px | top-left corner of the main panel |
| `rounded-full` | — | chips, avatars, toggles, progress bars |

Spacing: 4px base. Card padding 16–20px. Page padding 32px horizontal, 24–28px top. Gap between cards 16–24px.
Elevation: cards `shadow-card`; dialogs/sheets/popovers `shadow-overlay`; secondary buttons/inputs `shadow-xs`.

## 5. Components (build these in `components/common` and theme the shadcn ones)
- **Button** — height 36 (lg 44), radius 10, Figtree 500 14px, 6px icon gap.
  - primary: `bg-primary text-primary-foreground hover:bg-primary-hover` + tiny shadow
  - secondary: `bg-card border border-input shadow-xs hover:bg-hover`
  - ghost: transparent, `hover:bg-hover`
  - destructive: `bg-destructive text-white`
- **Icon button** — 36×36, radius 10, `text-muted-foreground hover:bg-hover`, always has `aria-label`.
- **StatusPill / SeverityPill** — `inline-flex h-6 items-center gap-1.5 rounded-sm px-2.5 text-xs font-semibold` + `toneClasses[tone]`, with a 6px `bg-current` dot before the label. Centred inside table cells.
- **Chip** — `h-6 rounded-full px-2.5 text-xs font-medium bg-raised`; `primary` variant = `bg-primary-soft text-primary-text`.
- **Card / SectionCard** — `rounded-xl border bg-card shadow-card p-4 md:p-5`, title as H3 + optional right-side link/chip.
- **StatCard** — label (12px muted) → number (Poppins 600 28–32px) → hint line (12px; red/green when it is a change).
- **Table** — wrapped in `rounded-lg border overflow-hidden`; header row `bg-raised text-xs font-semibold text-muted-foreground`; rows 48px; only horizontal dividers; `hover:bg-raised`. Grouped tables get a 4px `border-l` strip in the group’s vivid colour on the first column and a coloured group title (Poppins 16/600) above.
- **SegmentedControl** — container `bg-raised border rounded-md p-[3px] gap-0.5`; options `rounded-[7px] px-3 py-1 text-[13px]`; selected = `bg-card shadow-card text-foreground`.
- **Tabs** — underline style: 2px `border-primary` under the active tab, active text `text-primary-text`; counts as small chips.
- **Input / Select / Textarea** — height 40, radius 10, `border-input shadow-xs`, focus `border-primary ring-[3px] ring-primary-soft`.
- **Toggle (Switch)** — 36×20, `bg-input` off, `bg-primary` on.
- **Progress bar** — 8px, `rounded-full bg-raised`, fill `rounded-full` in a vivid tone.
- **Avatar** — 28px circle, initials 11px/600 white on the person’s colour (see mock data). Unassigned = dashed border, “?”.
- **Timeline event icon** — 32px circle with a soft tone background and a coloured stroke icon (e.g. red bg `bg-status-red-bg` + `text-status-red` thermometer).
- **Dialog / Sheet** — radius 16, `shadow-overlay`, scrim `bg-[var(--scrim)]`. “New incident” is a right-side Sheet 560px wide.
- **Toast** — shadcn `sonner`, used for any action that would call a server.

## 6. Layout
- **AppShell:** Topbar (56px, on `bg-background`) + Sidebar (248px, on `bg-sidebar`) + main **panel** (`bg-panel rounded-tl-2xl shadow-xs`) that scrolls.
- **Topbar:** logo (30px rounded square in `bg-brand` with a white wave + dot), product name “Driftwatch” (Poppins 600 18px), workspace switcher (“Halden & Rowe Freight”), centred pill search (max 520px, “Ctrl K” hint), live clock chip (green dot, “Live · 14:20 CET”), theme toggle, help, notifications (badge), avatar.
- **Sidebar:** Pulse, Incidents (27), Shipments, Network, Accounts, Decisions (9), Insights, Ledger · “Saved views” with coloured dots · Settings, Help centre · user card at the bottom. Active item = `bg-sidebar-accent text-sidebar-accent-foreground font-semibold rounded-md`.
- **Settings:** a 232px SettingsNav inside the panel, content max 860–940px.
- Content max width: none for boards and tables; 860px for forms.

## 7. Iconography
lucide-react, stroke 1.75–2, 16px in buttons, 18px in nav. Never emoji.

## 8. Voice
Short, plain, specific. “Breach in 3 h 40 m”, “Take ownership”, “Message account”. Numbers before adjectives.
