import { incidentStatus, type IncidentStatus } from "@/lib/status"
import { StatusPill } from "@/components/common/StatusPill"

type IncidentStatusPillProps = { status: IncidentStatus; className?: string }

export function IncidentStatusPill({ status, className }: IncidentStatusPillProps) {
  const { label, tone } = incidentStatus[status]
  return <StatusPill tone={tone} label={label} className={className} />
}
