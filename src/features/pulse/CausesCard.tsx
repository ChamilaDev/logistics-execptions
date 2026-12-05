import { ProgressBar } from "@/components/common/ProgressBar"
import { SectionCard } from "@/components/common/SectionCard"
import { causesThisWeek } from "@/data/mock-data"

export function CausesCard() {
  const max = Math.max(...causesThisWeek.map((c) => c.count))
  return (
    <SectionCard title="Causes this week">
      <ul className="flex flex-col gap-3">
        {causesThisWeek.map((c) => (
          <li key={c.cause} className="grid grid-cols-[minmax(110px,170px)_1fr_36px] items-center gap-3 text-xs">
            <span className="truncate">{c.cause}</span>
            <ProgressBar value={(c.count / max) * 100} tone="blue" aria-label={`${c.cause}: ${c.count} incidents`} />
            <span className="text-right font-semibold tabular-nums">{c.count}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
