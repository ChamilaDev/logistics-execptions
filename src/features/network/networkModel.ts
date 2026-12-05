import { hubs, incidents, lanes, type Hub } from "@/data/mock-data"
import type { HubState, Tone } from "@/lib/status"

export const VIEW_W = 1000
export const VIEW_H = 700

export type Lane = (typeof lanes)[number]

/** Hubs drawn on the European schematic (Singapore is off-map). */
export const mapHubs = hubs.filter((h) => h.x > 0 || h.y > 0)
export const hubMap = new Map(hubs.map((h) => [h.id, h]))

const stateRank: Record<HubState, number> = { congested: 0, slow: 1, no_signal: 2, flowing: 3 }

/** Hubs with live port data, worst first: the left-hand list. */
export const watchedHubs = mapHubs
  .filter((h) => h.dwell !== "")
  .sort((a, b) => stateRank[a.state] - stateRank[b.state] || b.incidents - a.incidents)

export function hubSubtitle(h: Hub) {
  if (h.state === "flowing") return h.note || "Normal"
  const note = h.note ? ` · ${h.note.charAt(0).toLowerCase()}${h.note.slice(1)}` : ""
  return h.dwell ? `Dwell ${h.dwell}${note}` : h.note
}

/** Short map label: "Rotterdam Maasvlakte" → "Rotterdam". */
export const shortName = (h: Hub) => h.name.split(" ")[0]

export const laneLabel = (l: Lane) => `${hubMap.get(l.from)?.name.split(" ")[0]} → ${hubMap.get(l.to)?.name.split(" ")[0]}`
export const laneKey = (l: Lane) => `${l.from}-${l.to}`

export const hubIncidents = (hubId: string) => incidents.filter((i) => i.hubId === hubId && i.status !== "resolved")

/** Extra context for the busiest hubs (not in the shared mock data). */
export const hubBriefs: Record<string, { lead: string; text: string }> = {
  rotterdam: { lead: "Storm Elin:", text: "wind limits stopped cranes 02:00–07:30. Shore power fault on block K7 since 13:47." },
  felixstowe: { lead: "Storm Elin:", text: "berths 6–8 closed overnight. 11 vessels queuing at anchor, first slots from 18:00." },
}

/** SVG stroke class per state tone (vivid palette, theme-aware). */
export const strokeTone: Record<Tone, string> = {
  red: "stroke-vivid-red",
  orange: "stroke-vivid-orange",
  yellow: "stroke-vivid-yellow",
  green: "stroke-vivid-green",
  blue: "stroke-primary",
  purple: "stroke-vivid-purple",
  grey: "stroke-vivid-grey",
}

export type LabelSide = "left" | "right" | "top" | "bottom"
/** Labels sit right of their node unless a neighbour or a floating card is in the way. */
export const labelSide: Record<string, LabelSide> = { felixstowe: "top", antwerp: "bottom", lyon: "left", gdansk: "top" }

/**
 * Where the 1000×700 schematic sits inside the panel (percent insets), leaving room for the
 * floating hub list (left), hub details (right) and legend (bottom). The grid still fills the panel.
 */
export const MAP_INSET = { left: 18, right: 20, top: 6, bottom: 9 }
export const mapX = (x: number) => MAP_INSET.left + (x / VIEW_W) * (100 - MAP_INSET.left - MAP_INSET.right)
export const mapY = (y: number) => MAP_INSET.top + (y / VIEW_H) * (100 - MAP_INSET.top - MAP_INSET.bottom)
