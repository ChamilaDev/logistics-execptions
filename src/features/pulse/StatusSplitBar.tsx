import { incidentStatus, toneClasses, type IncidentStatus } from "@/lib/status"
import { cn } from "@/lib/utils"

type StatusSplitBarProps = { split: Partial<Record<IncidentStatus, number>>; className?: string }

/**
 * 28px stacked bar of open incidents by status, in soft tones.
 * Wide segments (≥ 20% of the total) spell out the status; narrow ones show just the count.
 */
export function StatusSplitBar({ split, className }: StatusSplitBarProps) {
  const entries = (Object.entries(split) as [IncidentStatus, number][]).filter(([, n]) => n > 0)
  const total = entries.reduce((sum, [, n]) => sum + n, 0)
  const summary = entries.map(([s, n]) => `${n} ${incidentStatus[s].label.toLowerCase()}`).join(", ")

  return (
    <div
      role="img"
      aria-label={`Status split: ${summary}`}
      className={cn("flex h-7 overflow-hidden rounded-md", className)}
    >
      {entries.map(([status, n]) => {
        const { label, tone } = incidentStatus[status]
        const wide = n / total >= 0.2
        return (
          <span
            key={status}
            title={`${label}: ${n}`}
            style={{ flexGrow: n, flexBasis: 0 }}
            className={cn(
              "flex min-w-6 items-center justify-center overflow-hidden px-1 text-xs font-semibold whitespace-nowrap",
              toneClasses[tone]
            )}
          >
            {wide ? `${n} ${label.toLowerCase()}` : n}
          </span>
        )
      })}
    </div>
  )
}
