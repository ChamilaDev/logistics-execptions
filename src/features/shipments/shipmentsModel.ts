import { accountById, shipmentModeTotals, type Shipment } from "@/data/mock-data"
import { shipmentStatus, type ShipmentStatus, type Tone } from "@/lib/status"

export type Mode = Shipment["mode"]
export type GroupBy = "mode" | "status" | "none"

export const modes: { mode: Mode; label: string; tone: Tone; total: number }[] = [
  { mode: "ocean", label: "Ocean", tone: "blue", total: shipmentModeTotals.ocean },
  { mode: "road", label: "Road", tone: "green", total: shipmentModeTotals.road },
  { mode: "air_rail", label: "Air & rail", tone: "purple", total: shipmentModeTotals.air_rail },
]

/** The five live statuses shown as count cards (delivered is not "moving"). */
export const cardStatuses: ShipmentStatus[] = ["on_track", "at_risk", "delayed", "held", "silent"]

export type ShipmentFilters = {
  status: ShipmentStatus | null
  query: string
  accounts: ReadonlySet<string>
  carriers: ReadonlySet<string>
  lanes: ReadonlySet<string>
  next48h: boolean
}

export const emptyFilters: ShipmentFilters = {
  status: null,
  query: "",
  accounts: new Set(),
  carriers: new Set(),
  lanes: new Set(),
  next48h: false,
}

// Demo clock: Thursday 3 December, 14:20 CET.
const MONTHS: Record<string, number> = { Nov: -30, Dec: 0 }
const NOW = toMinutes(3, 14 * 60 + 20)
function toMinutes(day: number, minuteOfDay: number) {
  return day * 24 * 60 + minuteOfDay
}

/** "4 Dec 04:50" → minutes since 0 Dec, or null for "— customs". */
export function etaMinutes(eta: string): number | null {
  const m = eta.match(/^(\d{1,2}) (\w{3}) (\d{2}):(\d{2})$/)
  if (!m || !(m[2] in MONTHS)) return null
  return toMinutes(Number(m[1]) + MONTHS[m[2]], Number(m[3]) * 60 + Number(m[4]))
}

export function arrivesWithin48h(s: Shipment) {
  const eta = etaMinutes(s.eta)
  return eta !== null && eta >= NOW - 60 && eta <= NOW + 48 * 60
}

export function matches(s: Shipment, f: ShipmentFilters, ignoreStatus = false) {
  const q = f.query.trim().toLowerCase()
  const account = accountById(s.accountId).name
  return (
    (ignoreStatus || f.status === null || s.status === f.status) &&
    (q === "" || [s.id, s.equipment, account, s.lane, s.carrier, s.incidentId ?? ""].some((v) => v.toLowerCase().includes(q))) &&
    (f.accounts.size === 0 || f.accounts.has(s.accountId)) &&
    (f.carriers.size === 0 || f.carriers.has(s.carrier)) &&
    (f.lanes.size === 0 || f.lanes.has(s.lane)) &&
    (!f.next48h || arrivesWithin48h(s))
  )
}

export type ShipmentGroup = { key: string; label: string; tone: Tone; meta: string; rows: Shipment[] }

export function groupShipments(rows: Shipment[], by: GroupBy, filtered: boolean): ShipmentGroup[] {
  const meta = (total: number, shown: number) =>
    filtered ? `${shown} of ${total.toLocaleString("en-GB")} shown` : `${total.toLocaleString("en-GB")} shipments`
  if (by === "mode") {
    return modes
      .map((m) => {
        const list = rows.filter((s) => s.mode === m.mode)
        return { key: m.mode, label: m.label, tone: m.tone, meta: meta(m.total, list.length), rows: list }
      })
      .filter((g) => g.rows.length > 0)
  }
  if (by === "status") {
    return cardStatuses
      .map((st) => {
        const list = rows.filter((s) => s.status === st)
        return { key: st, label: shipmentStatus[st].label, tone: shipmentStatus[st].tone, meta: `${list.length} shown`, rows: list }
      })
      .filter((g) => g.rows.length > 0)
  }
  return rows.length ? [{ key: "all", label: "All shipments", tone: "blue", meta: `${rows.length} shown`, rows }] : []
}
