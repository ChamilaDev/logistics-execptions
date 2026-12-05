import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { SeverityPill } from "@/components/common/SeverityPill"
import { StatusPill } from "@/components/common/StatusPill"
import {
  accountHealth,
  decisionStage,
  feedHealth,
  hubState,
  incidentStatus,
  severity,
  shipmentStatus,
  type IncidentStatus,
  type Severity,
  type Tone,
} from "@/lib/status"
import { KitRow, KitSection } from "./KitSection"

const others: { label: string; map: Record<string, { label: string; tone: Tone }> }[] = [
  { label: "Shipment status", map: shipmentStatus },
  { label: "Account health", map: accountHealth },
  { label: "Hub state", map: hubState },
  { label: "Feed health", map: feedHealth },
  { label: "Decision stage", map: decisionStage },
]

export function PillSection() {
  return (
    <KitSection title="Status and severity pills" note="Everything in src/lib/status.ts">
      <KitRow label="SeverityPill">
        {(Object.keys(severity) as Severity[]).map((s) => (
          <SeverityPill key={s} severity={s} />
        ))}
      </KitRow>
      <KitRow label="IncidentStatusPill">
        {(Object.keys(incidentStatus) as IncidentStatus[]).map((s) => (
          <IncidentStatusPill key={s} status={s} />
        ))}
      </KitRow>
      {others.map(({ label, map }) => (
        <KitRow key={label} label={label}>
          {Object.entries(map).map(([key, value]) => (
            <StatusPill key={key} tone={value.tone} label={value.label} />
          ))}
        </KitRow>
      ))}
    </KitSection>
  )
}
