# Driftwatch: prompts for Claude Code

## Before you start
1. Unzip this pack, rename the folder from `driftwatch-handoff` to `driftwatch` (or whatever you like), and open a terminal in it.
2. Make sure Node 20+ is installed (`node -v`).
3. Run `claude` in that folder. Claude Code reads `CLAUDE.md` automatically.
4. Paste the prompts **one at a time**, in order. Wait for each one to finish, check the result in the browser (`npm run dev`), then paste the next.
5. If something looks off, tell it plainly, e.g. “The Pulse status pills are too tall; match reference/Main.dc.html”.

Tip: before prompt 1, press **Shift+Tab** twice to switch to plan mode. Approve the plan, then let it run.

---

## Prompt 1: Project setup and theme
```
Read CLAUDE.md, DESIGN.md and SCREENS.md first.

Set up the project in this folder (keep the existing docs and folders):
- Vite + React + TypeScript, following the official shadcn/ui Vite guide (https://ui.shadcn.com/docs/installation/vite) with Tailwind CSS v4 and the "@/" path alias.
- Install react-router-dom, lucide-react, recharts, sonner and tw-animate-css.
- Replace src/index.css with design-system/globals.css.
- Copy design-system/status.ts to src/lib/status.ts and mock-data/mock-data.ts to src/data/mock-data.ts. Fix any import paths.
- Add the shadcn components: button, card, badge, input, textarea, select, checkbox, radio-group, switch, tabs, table, dialog, sheet, dropdown-menu, avatar, tooltip, separator, scroll-area, progress, sonner, chart, toggle-group, popover, command.
- Theme the generated shadcn components to match DESIGN.md: button height 36 / radius 10 / variants primary, secondary, ghost, destructive; input height 40 / radius 10 with the focus ring; cards radius 16 with shadow-card; tables per DESIGN.md.
- Add src/lib/theme.ts: light/dark toggle that sets the .dark class on <html>, saves to localStorage and defaults to the system preference.

Then run npm run build and npm run lint and fix every error. Show me the final folder tree.
```

## Prompt 2: Shared components and a component kit page
```
Build the shared components in src/components/common, following DESIGN.md section 5 exactly:
StatusPill (takes a tone and a label, with a 6px dot), SeverityPill and IncidentStatusPill (both use src/lib/status.ts), Chip (default and primary), StatCard, SectionCard (title, optional action on the right), SegmentedControl, ProgressBar (tone fill), PersonAvatar (from a person id, with an unassigned dashed state), AvatarStack, TimelineIcon (soft tone circle with a lucide icon), GroupedTable helpers (group title + 4px left strip), EmptyState, PageHeader (title, count chip, subtitle, actions slot).

Then make a /kit route that shows every component and every tone in a grid, with a theme toggle at the top, so I can check light and dark side by side. Use only theme tokens: no hex values in components.

Run build and lint, then fix everything.
```

## Prompt 3: App shell, routes and theme toggle
```
Build the app shell from reference/Topbar.dc.html, reference/Sidebar.dc.html and reference/SettingsNav.dc.html:
- AppShell: Topbar (56px) + Sidebar (248px) on bg-background, and the main panel (bg-panel, rounded-tl-2xl, shadow-xs) that scrolls on its own.
- Topbar: logo mark (30px rounded square in bg-brand with a white wave path and a dot, as in the reference SVG), "Driftwatch", workspace switcher dropdown, centred pill search that opens a command palette (shadcn command) listing incidents, shipments and accounts from mock data, live clock chip, a working theme toggle, help, notifications popover (4 items), avatar menu.
- Sidebar: nav items with lucide icons and counts, the active item styled per DESIGN.md, "Saved views" with coloured dots, Settings and Help centre at the bottom, user card. It collapses to icons below 1280px and becomes a Sheet below 768px.
- SettingsNav for the settings pages.
- Set up every route in SCREENS.md with a simple placeholder page that uses PageHeader. /login has no shell.

Run build and lint, then fix everything.
```

## Prompt 4: Pulse (overview)
```
Build the Pulse screen at "/" to match reference/Main.dc.html, using data from src/data/mock-data.ts:
greeting and date line; SegmentedControl, Share and "New incident" (opens the New incident sheet; just the trigger for now); the brand-soft "Afternoon briefing" card; 5 StatCards; the "Hot list" with a stacked status bar (from incidentTotals.statusSplit) and a table of the 5 most urgent incidents (rows link to the incident page; "Take it" assigns locally and shows a toast); Hub health bars; Your queue; Causes this week bars; Live activity feed.
Check it in light and dark, then run build and lint and fix everything.
```

## Prompt 5: Incidents board and the New incident sheet
```
Build /incidents to match reference/Incidents.dc.html and the New incident sheet to match reference/IncidentsNew.dc.html.
Board: PageHeader with avatar stack, Automations, Export; underline tabs (only "Main table" needs to work; the others show an EmptyState); toolbar with a working search, Person filter, Filter popover (hub and status, starting with 2 active), Sort and "Group by: Severity"; grouped tables (Critical, High, Medium & low, plus a collapsible "Resolved today") with checkboxes, a bulk-action bar when rows are selected, and a summary row per group.
Sheet (opens from "New incident" anywhere, and at /incidents?new=1): right-side, 560px, all fields from the reference, local form state with simple validation; "Log incident" shows a toast and goes to /incidents/INC-3112.
Run build and lint, then fix everything.
```

## Prompt 6: Incident detail (4 tabs)
```
Build the incident detail for INC-3112 using incidentDetail from mock data. Four routes share one IncidentHeader (reference/IncidentHeader.dc.html):
- /incidents/:id → Timeline (reference/Incident.dc.html): no-owner banner with suggested owners, update composer, filter chips, day-grouped timeline with TimelineIcon, temperature chart (shadcn chart / Recharts, with the 8 °C limit as a dashed reference line and the safe band shaded), Shipment details and Account cards.
- /incidents/:id/playbooks → reference/IncidentPlaybooks.dc.html (3 option cards, A highlighted; arrival-vs-commitment bars; similar past incidents).
- /incidents/:id/updates → reference/IncidentNotify.dc.html (composer + live email preview that updates as you type).
- /incidents/:id/close → reference/IncidentClose.dc.html (cause chips, outcome radio cards, checklist, summary that updates from the form).
The header's progress step, status pill, primary action and "Breach in" box change per tab exactly as in the references. "Take ownership" switches the incident to Working on it locally.
Run build and lint, then fix everything.
```

## Prompt 7: Shipments and Network
```
Build /shipments (reference/Shipments.dc.html): 5 status count cards that also filter the table, toolbar, tables grouped by mode with Journey progress bars, status pills and incident links.
Build /network (reference/Network.dc.html): a full-panel SVG schematic map drawn from hubs and lanes in mock data (lanes coloured by state, dashed where flagged; hub labels as pills showing incident counts). Floating left card with the hub list (click to select), floating right card with the selected hub's details (Rotterdam selected by default), legend and zoom buttons (zoom scales the SVG). Everything uses theme tokens, so it works in dark mode.
Run build and lint, then fix everything.
```

## Prompt 8: Accounts
```
Build /accounts (reference/Accounts.dc.html) with working filter chips and a Cards/Table toggle (the table view uses the same data), then /accounts/:id (reference/Account.dc.html: header, StatCards, tabs, on-time line chart with a 98% target line, contract commitments, incidents by cause, open incidents table) and /accounts/:id/contacts (reference/AccountContacts.dc.html). Use Velora Pharma's data for the detail pages; other accounts show the same layout with their basic info and an EmptyState where there's no detail data.
Run build and lint, then fix everything.
```

## Prompt 9: Decisions and Insights
```
Build /decisions (reference/Decisions.dc.html): 4 StatCards, "Only mine" switch, Kanban/Table toggle, 5 columns with tinted header bars, cards per the reference. Approve/Decline/Start move cards between columns locally and show a toast. Drag and drop is optional; use @dnd-kit if you add it.
Build /insights (reference/Insights.dc.html): range SegmentedControl, filters, 4 StatCards, incidents-per-day bar chart (the storm days in the brand colour, with tooltips), where incidents start, time to fix by severity, accounts hit hardest. Use the shadcn chart component.
Run build and lint, then fix everything.
```

## Prompt 10: Ledger, Help and Sign in
```
Build /ledger (reference/Ledger.dc.html): search and filters that work, a table, and the right-hand detail panel for the selected row (select a row by clicking it; the 14:40 "Took ownership" row starts selected).
Build /help (reference/Help.dc.html) and /login (reference/Login.dc.html; "Open demo" and "Sign in" both go to "/"; no real authentication).
Run build and lint, then fix everything.
```

## Prompt 11: Settings
```
Build the 6 settings pages with SettingsNav: /settings (General), /settings/rules, /settings/alerts, /settings/connections, /settings/team, /settings/roles. Match the reference files listed in SCREENS.md. All switches, checkboxes, segmented controls and inputs hold local state; Save and Discard show toasts. Detection rules render from detectionRules (sentence parts with value chips and severity pills). The permission matrix renders from permissions.
Run build and lint, then fix everything.
```

## Prompt 12: Polish and QA pass
```
Do a full QA pass over every route in SCREENS.md:
1. Compare each screen with its reference file and fix layout, spacing, radius and copy differences.
2. Dark mode: check every screen with .dark on. No hard-coded colours, no unreadable text, no white flashes.
3. Responsive: 1440, 1280, 1024 and 768 widths. Tables scroll inside their containers, toolbars wrap, and the sidebar collapses as specified.
4. Accessibility: keyboard focus visible everywhere, icon buttons labelled, dialogs trap focus, contrast at least 4.5:1.
5. Remove dead code, make sure there are no `any` types, then run build and lint until both are clean.
Give me a short list of what you changed.
```

## Optional prompt 13: Deploy
```
Prepare this for static hosting on Vercel: add a vercel.json rewrite so client-side routes work, make sure `npm run build` outputs to dist, and write a short README with how to run and deploy it.
```
