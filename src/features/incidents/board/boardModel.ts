import { accountById, hubs, incidentTotals, type Incident } from "@/data/mock-data"
import { incidentStatus, type IncidentStatus, type Severity, type Tone } from "@/lib/status"

// ---------- Durations ("3 h 40 m", "1 d 2 h", "8 m ago") ----------
export function toMinutes(text: string | null): number {
  if (!text) return Number.POSITIVE_INFINITY
  let total = 0
  for (const [, n, unit] of text.matchAll(/(\d+)\s*(d|h|m)\b/g)) {
    total += Number(n) * (unit === "d" ? 1440 : unit === "h" ? 60 : 1)
  }
  return total
}

// ---------- Filters ----------
export const OTHER_HUB = "other"
export const hubOptions: { value: string; label: string }[] = [
  ...hubs.filter((h) => h.incidents > 0).map((h) => ({ value: h.id, label: h.name.split(" ")[0] })),
  { value: OTHER_HUB, label: "Other locations" },
]
export const statusOptions = Object.keys(incidentStatus) as IncidentStatus[]

export type BoardFilters = { hubs: ReadonlySet<string>; statuses: ReadonlySet<IncidentStatus> }

/** Two filters on by default: every hub except Singapore, and every status except Resolved. */
export const defaultFilters: BoardFilters = {
  hubs: new Set(hubOptions.map((o) => o.value).filter((v) => v !== "singapore")),
  statuses: new Set(statusOptions.filter((s) => s !== "resolved")),
}

const sameSet = <T,>(a: ReadonlySet<T>, b: ReadonlySet<T>) => a.size === b.size && [...a].every((v) => b.has(v))

export function activeFilterCount(f: BoardFilters): number {
  return (f.hubs.size < hubOptions.length ? 1 : 0) + (f.statuses.size < statusOptions.length ? 1 : 0)
}

export function isDefaultFilters(f: BoardFilters): boolean {
  return sameSet(f.hubs, defaultFilters.hubs) && sameSet(f.statuses, defaultFilters.statuses)
}

export function filterSummary(f: BoardFilters): string {
  const parts: string[] = []
  if (f.hubs.size < hubOptions.length) {
    const labels = hubOptions.filter((o) => f.hubs.has(o.value)).map((o) => (o.value === OTHER_HUB ? "other locations" : o.label))
    parts.push(labels.length ? `Hub is any of ${labels.join(", ")}` : "No hubs selected")
  }
  if (f.statuses.size < statusOptions.length) {
    const missing = statusOptions.filter((s) => !f.statuses.has(s))
    if (f.statuses.size === 0) parts.push("No statuses selected")
    else if (missing.length <= 2) parts.push(`Status is not ${missing.map((s) => incidentStatus[s].label).join(" or ")}`)
    else parts.push(`Status is any of ${[...f.statuses].map((s) => incidentStatus[s].label).join(", ")}`)
  }
  return parts.join(" · ")
}

const hubKey = (i: Incident) => i.hubId ?? OTHER_HUB

export function matchesHub(i: Incident, f: BoardFilters) {
  return f.hubs.has(hubKey(i))
}

export const UNASSIGNED = "unassigned"

export function matchesPerson(i: Incident, people: ReadonlySet<string>) {
  return people.size === 0 || people.has(i.ownerId ?? UNASSIGNED)
}

export function matchesSearch(i: Incident, query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return [i.id, i.title, i.shipmentId, i.location, i.cause, accountById(i.accountId).name].some((v) =>
    v.toLowerCase().includes(q)
  )
}

// ---------- Saved views (sidebar) ----------
export const savedViewMatchers: Record<string, (i: Incident, me: string) => boolean> = {
  mine: (i, me) => i.ownerId === me,
  "needs-owner": (i) => i.status === "needs_owner",
  "storm-elin": (i) => i.cause === "Weather" || i.cause === "Port congestion",
  "cold-chain": (i) => i.cause === "Cold-chain alarm",
}

// ---------- Sort ----------
export type SortKey = "breach" | "exposure" | "updated" | "id"
export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "breach", label: "Breach time" },
  { value: "exposure", label: "Exposure" },
  { value: "updated", label: "Last updated" },
  { value: "id", label: "Incident ID" },
]

export function sortIncidents(rows: Incident[], key: SortKey): Incident[] {
  const sorted = [...rows]
  switch (key) {
    case "breach":
      return sorted.sort((a, b) => toMinutes(a.breachIn) - toMinutes(b.breachIn))
    case "exposure":
      return sorted.sort((a, b) => b.exposure - a.exposure)
    case "updated":
      return sorted.sort((a, b) => toMinutes(a.updated) - toMinutes(b.updated))
    case "id":
      return sorted.sort((a, b) => b.id.localeCompare(a.id))
  }
}

// ---------- Grouping ----------
export type GroupKey = "severity" | "status"
export const groupOptions: { value: GroupKey; label: string }[] = [
  { value: "severity", label: "Severity" },
  { value: "status", label: "Status" },
]

export type BoardGroup = {
  key: string
  title: string
  tone: Tone
  /** Total in the whole workspace (mock data shows a sample). */
  total?: number
  rows: Incident[]
}

const severityGroups: { key: string; title: string; tone: Tone; severities: Severity[]; total: number }[] = [
  { key: "critical", title: "Critical — act now", tone: "red", severities: ["critical"], total: 3 },
  { key: "high", title: "High", tone: "orange", severities: ["high"], total: 9 },
  { key: "medium-low", title: "Medium & low", tone: "blue", severities: ["medium", "low"], total: 15 },
]

/** Open incidents grouped; resolved incidents are returned separately for the collapsible group. */
export function groupIncidents(rows: Incident[], by: GroupKey): BoardGroup[] {
  const open = rows.filter((r) => r.status !== "resolved")
  if (by === "severity") {
    return severityGroups.map((g) => ({
      key: g.key,
      title: g.title,
      tone: g.tone,
      total: g.total,
      rows: open.filter((r) => g.severities.includes(r.severity)),
    }))
  }
  const split: Partial<Record<IncidentStatus, number>> = incidentTotals.statusSplit
  return statusOptions
    .filter((s) => s !== "resolved")
    .map((s) => ({
      key: s,
      title: incidentStatus[s].label,
      tone: incidentStatus[s].tone,
      total: split[s],
      rows: open.filter((r) => r.status === s),
    }))
}

// ---------- Columns ----------
export type ColumnKey = "account" | "location" | "status" | "owner" | "breach" | "exposure" | "updated"
export const columnOptions: { value: ColumnKey; label: string }[] = [
  { value: "account", label: "Account" },
  { value: "location", label: "Location" },
  { value: "status", label: "Status" },
  { value: "owner", label: "Owner" },
  { value: "breach", label: "Breach in" },
  { value: "exposure", label: "Exposure" },
  { value: "updated", label: "Updated" },
]
