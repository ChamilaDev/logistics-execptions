import { toneFill, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"

type ProgressBarProps = {
  /** 0–100 */
  value: number
  tone?: Tone
  "aria-label": string
  className?: string
}

/** 8px track (bg-raised), rounded fill in a vivid tone. */
export function ProgressBar({ value, tone = "blue", className, "aria-label": ariaLabel }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, value))
  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cn("h-2 w-full overflow-hidden rounded-full bg-raised", className)}
    >
      <div className={cn("h-full rounded-full transition-[width]", toneFill[tone])} style={{ width: `${pct}%` }} />
    </div>
  )
}

export type StackedSegment = { tone: Tone; value: number; label: string }

type StackedBarProps = {
  segments: readonly StackedSegment[]
  "aria-label": string
  className?: string
}

/** Mini status bar: segments sized by value, 2px gaps (group summary rows, hot list). */
export function StackedBar({ segments, className, "aria-label": ariaLabel }: StackedBarProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1
  const summary = segments.map((s) => `${s.label} ${s.value}`).join(", ")
  return (
    <div
      role="img"
      aria-label={`${ariaLabel}: ${summary}`}
      className={cn("flex h-2 w-full gap-0.5 overflow-hidden rounded-full", className)}
    >
      {segments
        .filter((s) => s.value > 0)
        .map((s) => (
          <div
            key={s.label}
            title={`${s.label}: ${s.value}`}
            className={cn("h-full first:rounded-l-full last:rounded-r-full", toneFill[s.tone])}
            style={{ width: `${(s.value / total) * 100}%` }}
          />
        ))}
    </div>
  )
}
