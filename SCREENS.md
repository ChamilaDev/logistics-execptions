# Driftwatch screens

Each screen has a reference design in `reference/` (open it before building). All data comes from `src/data/mock-data.ts`.
Persona: **Anika de Vries**, Disruption Lead at **Halden & Rowe Freight** (Rotterdam). “Now” is **Thursday 3 December 2026, 14:20 CET**.

| # | Screen | Route | Reference file |
|---|---|---|---|
| 1 | Sign in | `/login` | Login.dc.html |
| 2 | Pulse (overview) | `/` | Main.dc.html |
| 3 | Incidents board | `/incidents` | Incidents.dc.html |
| 4 | New incident sheet | `/incidents?new=1` (Sheet over the board) | IncidentsNew.dc.html |
| 5 | Incident — Timeline | `/incidents/:id` | Incident.dc.html |
| 6 | Incident — Playbooks | `/incidents/:id/playbooks` | IncidentPlaybooks.dc.html |
| 7 | Incident — Account updates | `/incidents/:id/updates` | IncidentNotify.dc.html |
| 8 | Incident — Close-out | `/incidents/:id/close` | IncidentClose.dc.html |
| 9 | Shipments | `/shipments` | Shipments.dc.html |
| 10 | Network map | `/network` | Network.dc.html |
| 11 | Accounts | `/accounts` | Accounts.dc.html |
| 12 | Account — Overview | `/accounts/:id` | Account.dc.html |
| 13 | Account — Contacts & messages | `/accounts/:id/contacts` | AccountContacts.dc.html |
| 14 | Decisions board | `/decisions` | Decisions.dc.html |
| 15 | Insights | `/insights` | Insights.dc.html |
| 16 | Ledger | `/ledger` | Ledger.dc.html |
| 17 | Settings — General | `/settings` | SettingsWorkspace.dc.html |
| 18 | Settings — Detection rules | `/settings/rules` | SettingsRules.dc.html |
| 19 | Settings — Alerts | `/settings/alerts` | SettingsAlerts.dc.html |
| 20 | Settings — Connections | `/settings/connections` | SettingsConnections.dc.html |
| 21 | Settings — Team | `/settings/team` | SettingsTeam.dc.html |
| 22 | Settings — Roles & access | `/settings/roles` | SettingsRoles.dc.html |
| 23 | Help centre | `/help` | Help.dc.html |

Shared parts: `Topbar.dc.html`, `Sidebar.dc.html`, `SettingsNav.dc.html`, `IncidentHeader.dc.html`.
Dark versions on the canvas are the same screens with `.dark` on — there are no separate dark designs to build.

## Screen notes

**1 Sign in** — split screen. Left: navy brand panel (#181b34 in both themes), logo, headline “Catch the drift before your customer does.”, three feature tiles (Spot it / Plan it / Say it). Right: SSO button, email + password, keep-signed-in, Sign in, and a brand-soft card “Just looking around?” with **Open demo** → `/`.

**2 Pulse** — greeting + date line; SegmentedControl (Today/7 days/30 days), Share, **New incident**. Brand-soft “Afternoon briefing” card (AI summary, two buttons). 5 StatCards. Left: “Hot list” — stacked status bar + table of top 5 incidents (incident, account, severity, status, breach in, owner / “Take it”). Right: Hub health (bars) and Your queue. Bottom: Causes this week (bars) and Live activity (feed).

**3 Incidents** — title + count, avatar stack, Automations, Export. Tabs (Main table/Kanban/Timeline/By hub). Toolbar: New incident, search, Person, Filter·2 (active), Sort, Group by, Hide columns, filter summary. Grouped tables: Critical (red strip), High (orange), Medium & low (blue), collapsed “Resolved today” (green). Columns: checkbox, Incident (title + shipment id), Account, Location, Status, Owner, Breach in, Exposure, Updated. Group summary row with mini status bar and total exposure.

**4 New incident** — right Sheet 560px: Shipment search + matched shipment card; disruption type chips (single select); Severity as 4 pill buttons with AI suggestion line; New ETA date + time; What happened textarea; switches “Assign to me”, “Alert account manager”; Cancel / Log incident (toast + go to incident).

**5–8 Incident detail** — shared **IncidentHeader**: breadcrumb, severity + status pills + type chip, H1, meta line, actions (Take ownership/Reassign, Escalate, Message account, Close incident, ⋯), a 6-step progress bar (Detected, Triage, Owner, Plan, Notify, Close) with the current step in blue and done steps green, a “Breach in” box (red-soft) and tabs (Timeline 11 / Playbooks 3 / Account updates / Close-out). The step and breach text change per tab exactly as in the references.
- *Timeline:* red-soft “no owner” banner with suggested owners; update composer with Team only / Visible to account; filter chips; day-grouped event list with tinted icon circles. Right column: cargo temperature line chart with 8 °C limit, Shipment details list, Account card.
- *Playbooks:* 3 option cards (A recommended with blue 2px border, B needs approval, C breaches) — arrival, vs commitment, cost, product risk pill, approval, bullets, action button. Below: arrival-vs-commitment bars and similar past incidents.
- *Account updates:* composer (To chips, channel segmented, template, ETA, subject, message, “Rewrite with Driftwatch”, checkboxes, Save draft/Schedule/Send) + live email preview card + contract reminder.
- *Close-out:* root cause chips, fix select, actual cost, 4 outcome radio cards, lessons textarea, follow-up switch, Close incident. Right: checklist and saved summary.

**9 Shipments** — 5 status count cards; toolbar; tables grouped by mode (Ocean / Road / Air & rail) with Journey progress bar, status pill, ETA, linked incident.

**10 Network** — full-panel schematic map of Europe (SVG lanes coloured by state, hub labels as pills with incident counts). Floating left card: Hubs/Lanes/Vessels segmented, search, hub list with state pills (selected row highlighted). Floating right card: selected hub detail (stats, note, incidents, button). Legend bottom-left, zoom buttons bottom-right.

**11 Accounts** — filter chips (All/At risk/Watch/Healthy), Cards/Table toggle, 3-column grid of account cards (initials tile, name, sector·city, health pill, Moving/Incidents/On time, progress bar, tier chip, manager + note).

**12 Account overview** — header (tile, name, tier chip, health pill, meta, Monthly report, Message account), 5 StatCards, tabs, on-time line chart vs 98% target, contract commitments, incidents by cause, open incidents table.

**13 Contacts & messages** — ordered contact cards (1, 2, 3) and a message list; the latest message expanded with the customer’s reply.

**14 Decisions** — toggle “Only mine”, Kanban/Table; 4 StatCards (approval waiting, budget bar, hours won back, commitments saved); 5 kanban columns with tinted header bars (Choose a playbook, Needs approval, Ready to run, Running, Done this week); cards with id, severity pill, title, account, cost, effect, owner avatar, footer; Approve/Decline and Start buttons where relevant.

**15 Insights** — range segmented, filters, Export CSV, Schedule report; 4 StatCards; incidents-per-day bar chart (last 7 days in brand colour); where incidents start (bars); time-to-fix by severity table; accounts hit hardest table.

**16 Ledger** — immutable log note; search, Person, Type, Today/7 days/All; table (When, Who, Action, Type pill, On, Change, Source); right detail panel for the selected row with “Chain verified” box.

**17–22 Settings** — SettingsNav (Workspace: General, Detection rules, Alerts, Connections · People: Team, Roles & access · role note).
- *General:* identity (logo, name, domain, accent swatches), region (time zone, currency, units, week start), desk hours, demo data reset, Save.
- *Detection rules:* sentence-style rule cards with inline value chips + severity pill + toggle; severity raises (checkboxes); spending limits table.
- *Alerts:* event × channel (In-app/Email/Mobile push) switch table; digest segmented; quiet hours; account message defaults.
- *Connections:* 3 system cards (Harbor TMS, Ledgerline ERP, Pipeworks CRM needs sign-in); feeds table with health pills; developer access.
- *Team:* search + filters; people table with role, team, status pill, open incidents, last seen; Invite people.
- *Roles & access:* 5 role cards with a coloured top strip; permission matrix grouped by area (Yes pills / — / €1k).

**23 Help** — brand-soft hero with search and quick chips; 6-step lifecycle cards; guides grid; system status; support form.
