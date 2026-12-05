import { useOutletContext } from "react-router-dom"

import { incidentDetail, type Incident } from "@/data/mock-data"
import type { IncidentStatus } from "@/lib/status"

export type IncidentTab = "timeline" | "playbooks" | "updates" | "close"

/** 0-based index into incidentDetail.steps that each tab represents. */
export const tabStage: Record<IncidentTab, number> = { timeline: 2, playbooks: 3, updates: 4, close: 5 }

export type IncidentOutletContext = {
  incident: Incident
  /** Local owner: starts from the mock data, changes with Take ownership / Reassign. */
  ownerId: string | null
  assign: (personId: string | null) => void
  messagesSent: number
  recordMessage: () => void
}

export function useIncident() {
  return useOutletContext<IncidentOutletContext>()
}

/** Only INC-3112 has full detail in the mock data. */
export function isFeatured(incident: Incident) {
  return incident.id === incidentDetail.id
}

export function tabFromPath(pathname: string): IncidentTab {
  const last = pathname.replace(/\/+$/, "").split("/").pop()
  return last === "playbooks" || last === "updates" || last === "close" ? last : "timeline"
}

/** Status shown in the header. For INC-3112 it follows the reference per tab, plus local ownership. */
export function headerStatus(incident: Incident, tab: IncidentTab, ownerId: string | null): IncidentStatus {
  if (!isFeatured(incident)) {
    return ownerId && incident.status === "needs_owner" ? "working" : incident.status
  }
  if (tab === "close") return "recovering"
  return ownerId || tab !== "timeline" ? "working" : "needs_owner"
}
