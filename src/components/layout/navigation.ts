import {
  Activity,
  BarChart3,
  Building2,
  CircleHelp,
  GitBranch,
  Network,
  Package,
  ScrollText,
  Settings,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react"

import { currentUserId, decisions, incidentTotals, personById } from "@/data/mock-data"

export type NavItem = { to: string; label: string; icon: LucideIcon; count?: number; end?: boolean }

const openDecisions = decisions.filter((d) => d.stage !== "done").length

export const mainNav: NavItem[] = [
  { to: "/", label: "Pulse", icon: Activity, end: true },
  { to: "/incidents", label: "Incidents", icon: TriangleAlert, count: incidentTotals.open },
  { to: "/shipments", label: "Shipments", icon: Package },
  { to: "/network", label: "Network", icon: Network },
  { to: "/accounts", label: "Accounts", icon: Building2 },
  { to: "/decisions", label: "Decisions", icon: GitBranch, count: openDecisions },
  { to: "/insights", label: "Insights", icon: BarChart3 },
  { to: "/ledger", label: "Ledger", icon: ScrollText },
]

export const bottomNav: NavItem[] = [
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/help", label: "Help centre", icon: CircleHelp },
]

export type SavedView = { view: string; label: string; dotClass: string; count: number }

// Storm Elin / Cold chain counts come from the reference design (no per-view field in mock data).
export const savedViews: SavedView[] = [
  { view: "mine", label: "Assigned to me", dotClass: "bg-primary", count: personById(currentUserId)?.openIncidents ?? 0 },
  { view: "needs-owner", label: "Needs owner", dotClass: "bg-vivid-red", count: incidentTotals.needsOwner },
  { view: "storm-elin", label: "Storm Elin", dotClass: "bg-vivid-purple", count: 6 },
  { view: "cold-chain", label: "Cold chain", dotClass: "bg-vivid-orange", count: 5 },
]

export type SettingsNavGroup = { label: string; items: { to: string; label: string; end?: boolean }[] }

export const settingsNav: SettingsNavGroup[] = [
  {
    label: "Workspace",
    items: [
      { to: "/settings", label: "General", end: true },
      { to: "/settings/rules", label: "Detection rules" },
      { to: "/settings/alerts", label: "Alerts" },
      { to: "/settings/connections", label: "Connections" },
    ],
  },
  {
    label: "People",
    items: [
      { to: "/settings/team", label: "Team" },
      { to: "/settings/roles", label: "Roles & access" },
    ],
  },
]
