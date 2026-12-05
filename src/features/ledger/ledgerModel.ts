import { ledger, personById } from "@/data/mock-data"

export type LedgerEntry = (typeof ledger)[number]
export type LedgerRange = "today" | "7d" | "all"

export const AUTOMATIC = "auto"
export const ENTRIES_TODAY = 412

export const whoName = (e: LedgerEntry) => (e.personId ? (personById(e.personId)?.name ?? "Unknown") : "Driftwatch")

export const personOptions = [...new Set(ledger.map((e) => e.personId ?? AUTOMATIC))].map((id) => ({
  value: id,
  label: id === AUTOMATIC ? "Driftwatch (automatic)" : (personById(id)?.name ?? id),
}))
export const typeOptions = [...new Set(ledger.map((e) => e.type))].map((t) => ({ value: t, label: t }))

export type LedgerFilters = { query: string; people: ReadonlySet<string>; types: ReadonlySet<string> }

export function matchesEntry(e: LedgerEntry, f: LedgerFilters) {
  const q = f.query.trim().toLowerCase()
  return (
    (q === "" || [e.action, e.id, e.target, e.change, whoName(e), e.type, e.source].some((v) => v.toLowerCase().includes(q))) &&
    (f.people.size === 0 || f.people.has(e.personId ?? AUTOMATIC)) &&
    (f.types.size === 0 || f.types.has(e.type))
  )
}

/** Stable short hash for display ("9f3a…c217") when the mock entry doesn't carry one. */
export function displayHash(seed: string) {
  let h = 2166136261
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  const hex = (h >>> 0).toString(16).padStart(8, "0")
  return `${hex.slice(0, 4)}…${hex.slice(4)}`
}

/** "3 Dec, 14:40" → "Thursday 3 December 2026 · 14:40 CET" */
export function longWhen(when: string) {
  const m = when.match(/^(\d{1,2}) Dec, (\d{2}:\d{2})$/)
  if (!m) return when
  const date = new Date(Date.UTC(2026, 11, Number(m[1])))
  const day = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(date)
    .replace(",", "")
  return `${day} · ${m[2]} CET`
}

export function toCsv(rows: LedgerEntry[]) {
  const esc = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
  return [
    "entry,when,who,action,type,on,change,source",
    ...rows.map((e) => [e.id, e.when, whoName(e), e.action, e.type, e.target, e.change, e.source].map(esc).join(",")),
  ].join("\n")
}
