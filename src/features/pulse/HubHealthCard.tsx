import { ProgressBar } from "@/components/common/ProgressBar"
import { SectionCard } from "@/components/common/SectionCard"
import { hubById, hubHealth } from "@/data/mock-data"
import { cn } from "@/lib/utils"

export function HubHealthCard() {
  return (
    <SectionCard title="Hub health" action={<span className="text-xs text-muted-foreground">dwell vs. normal</span>}>
      <ul className="flex flex-col gap-3.5">
        {hubHealth.map((h) => {
          const name = hubById(h.hubId).name
          return (
            <li key={h.hubId}>
              <div className="flex justify-between gap-3 text-xs">
                <span className="font-semibold">{name}</span>
                <span
                  className={cn(
                    h.tone === "red" && "font-semibold text-danger-text",
                    h.tone !== "red" && h.pct >= 60 && "font-semibold"
                  )}
                >
                  {h.label}
                </span>
              </div>
              <ProgressBar value={h.pct} tone={h.tone} aria-label={`${name} dwell`} className="mt-1.5" />
            </li>
          )
        })}
      </ul>
    </SectionCard>
  )
}
