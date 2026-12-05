# Driftwatch — project rules for Claude Code

Driftwatch is a **front-end-only** UI for a freight disruption desk (port delays, cold-chain alarms, customs holds).
There is **no backend**. All data comes from typed mock data in `src/data/`. Do not add APIs, auth, databases or servers.

## Read these first
- `DESIGN.md` — the design system: colours, type, radius, components and rules. Follow it exactly.
- `SCREENS.md` — every screen, its route and its content.
- `design-system/globals.css` — the theme (light + dark). Copy it to `src/index.css`.
- `design-system/status.ts` — the status and severity palette.
- `mock-data/mock-data.ts` — the sample data. Copy it to `src/data/mock-data.ts`.
- `reference/*.dc.html` — the approved designs as HTML. Open the matching file before building a screen and match its layout and content. They use plain CSS classes from `reference/driftwatch-theme-v2.css`; rebuild them with Tailwind + shadcn, don’t copy the HTML.

## Stack
- Vite + React 18+ + TypeScript (strict)
- Tailwind CSS v4 + shadcn/ui (follow the official Vite install guide: https://ui.shadcn.com/docs/installation/vite)
- React Router for routes
- lucide-react for icons (stroke 1.75–2, size 16–18)
- Recharts via the shadcn `chart` component for charts
- Fonts: Poppins (headings, 500/600/700) and Figtree (body, 400/500/600/700) from Google Fonts

## Folder structure
```
src/
  components/ui/        shadcn components (generated, then themed)
  components/layout/    AppShell, Topbar, Sidebar, SettingsNav, PageHeader
  components/common/    StatusPill, SeverityPill, StatCard, SectionCard, EmptyState, AvatarStack, SegmentedControl
  features/<area>/      incidents, shipments, network, accounts, decisions, insights, ledger, settings, help, auth
  data/                 mock-data.ts (+ small helpers)
  lib/                  utils.ts, theme.ts (theme toggle)
  routes.tsx
```

## Rules
- Use theme tokens only (`bg-card`, `text-muted-foreground`, `border-border`, `bg-status-red-bg`…). Never hard-code hex colours in components.
- Every screen must look right in **light and dark**. The theme toggle in the top bar switches a `.dark` class on `<html>` and remembers the choice in localStorage.
- Statuses and severities always render through `StatusPill` / `SeverityPill` (soft tinted pill, coloured dot, 8px radius). Never solid-filled cells.
- Radius: cards 16px, buttons/inputs 10px, pills 8px, chips fully round. See DESIGN.md.
- Accessible: real `<button>`, `<a>`, `<label>`; `aria-label` on icon-only buttons; text contrast ≥ 4.5:1.
- Responsive down to 1024px; the sidebar collapses to icons below 1280px and to a sheet below 768px.
- Interactions are local state only (filters, tabs, dialogs, toggles). Buttons that would hit a server show a toast instead.
- Keep components small and typed. No `any`.
- After each screen: run `npm run build` and `npm run lint` and fix all errors before moving on.
