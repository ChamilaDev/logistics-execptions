import { shipments, type Account, type Shipment } from "@/data/mock-data"
import type { Severity } from "@/lib/status"

export const disruptionTypes = [
  "Port congestion",
  "Weather",
  "Customs & documents",
  "Cold-chain alarm",
  "Equipment",
  "Labour action",
  "Damage",
  "Tracking silent",
] as const
export type DisruptionType = (typeof disruptionTypes)[number]

export const severities: Severity[] = ["critical", "high", "medium", "low"]

/** First shipment whose id or equipment contains the query (3+ characters). */
export function findShipment(query: string): Shipment | null {
  const q = query.trim().toLowerCase()
  if (q.length < 3) return null
  return shipments.find((s) => s.id.toLowerCase().includes(q) || s.equipment.toLowerCase().includes(q)) ?? null
}

const baseSeverity: Record<DisruptionType, Severity> = {
  "Cold-chain alarm": "high",
  "Port congestion": "medium",
  Weather: "medium",
  "Customs & documents": "medium",
  Equipment: "medium",
  "Labour action": "medium",
  Damage: "low",
  "Tracking silent": "low",
}

const bump: Record<Severity, Severity> = { low: "medium", medium: "high", high: "high", critical: "critical" }

/** Rule-based stand-in for Driftwatch's severity suggestion. */
export function suggestSeverity(type: DisruptionType, account: Account): { severity: Severity; reason: string } {
  const keyAccount = account.tier === "Key account"
  const severity = keyAccount ? bump[baseSeverity[type]] : baseSeverity[type]
  const who = `${keyAccount ? "a key account" : `a ${account.tier.toLowerCase()} account`}`
  const reason =
    type === "Cold-chain alarm"
      ? `temperature-controlled ${account.sector.toLowerCase()} for ${who}`
      : `${type.toLowerCase()} for ${who}`
  return { severity, reason }
}

export type NewIncidentForm = {
  shipmentQuery: string
  type: DisruptionType | null
  severity: Severity | null
  etaDate: string
  etaTime: string
  description: string
  assignToMe: boolean
  alertManager: boolean
}

export const emptyForm: NewIncidentForm = {
  shipmentQuery: "",
  type: null,
  severity: null,
  etaDate: "",
  etaTime: "",
  description: "",
  assignToMe: true,
  alertManager: true,
}

export type FormErrors = Partial<Record<"shipment" | "type" | "severity" | "eta" | "description", string>>

export function validate(form: NewIncidentForm): FormErrors {
  const errors: FormErrors = {}
  if (!findShipment(form.shipmentQuery)) errors.shipment = "Pick a shipment: type at least 3 characters of its ID or container."
  if (!form.type) errors.type = "Choose the kind of disruption."
  if (!form.severity) errors.severity = "Choose a severity."
  if (form.etaTime && !form.etaDate) errors.eta = "Add a date for the new ETA, or clear the time."
  if (form.description.trim().length < 10) errors.description = "Describe what happened in a sentence or two."
  return errors
}
