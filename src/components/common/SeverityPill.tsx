import { severity as severityMap, type Severity } from "@/lib/status"
import { StatusPill } from "@/components/common/StatusPill"

type SeverityPillProps = { severity: Severity; className?: string }

export function SeverityPill({ severity, className }: SeverityPillProps) {
  const { label, tone } = severityMap[severity]
  return <StatusPill tone={tone} label={label} className={className} />
}
