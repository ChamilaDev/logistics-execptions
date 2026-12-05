import { Bell, CheckCircle2, Clock, FileWarning, MessageSquare, Ship, Thermometer, UserPlus, type LucideIcon } from "lucide-react"

import { GroupTitle } from "@/components/common/GroupedTable"
import { ProgressBar } from "@/components/common/ProgressBar"
import { StatusPill } from "@/components/common/StatusPill"
import { TimelineIcon } from "@/components/common/TimelineIcon"
import { toneFill, tones, toneStrip, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"
import { KitSection } from "./KitSection"

const toneIcons: Record<Tone, LucideIcon> = {
  red: Thermometer,
  orange: Clock,
  yellow: FileWarning,
  green: CheckCircle2,
  blue: Ship,
  purple: MessageSquare,
  grey: UserPlus,
}

const progressByTone: Record<Tone, number> = { red: 92, orange: 74, yellow: 58, green: 100, blue: 46, purple: 33, grey: 12 }

/** Every tone across every tone-driven component. */
export function ToneSection({ className }: { className?: string }) {
  return (
    <KitSection className={className} title="Tones" note="Pill · timeline icon · progress · group title + strip · vivid dot">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="text-left text-xs text-muted-foreground">
              <th className="pb-2 font-semibold">Tone</th>
              <th className="pb-2 font-semibold">StatusPill</th>
              <th className="pb-2 font-semibold">Icon</th>
              <th className="pb-2 font-semibold">ProgressBar</th>
              <th className="pb-2 font-semibold">Group title + strip</th>
              <th className="pb-2 font-semibold">Dot</th>
            </tr>
          </thead>
          <tbody>
            {tones.map((tone) => (
              <tr key={tone} className="border-t">
                <td className="py-2 pr-3 font-mono text-[12.5px] text-muted-foreground">{tone}</td>
                <td className="py-2 pr-3">
                  <StatusPill tone={tone} label={tone[0].toUpperCase() + tone.slice(1)} />
                </td>
                <td className="py-2 pr-3">
                  <TimelineIcon tone={tone} icon={toneIcons[tone]} label={`${tone} event`} />
                </td>
                <td className="w-32 py-2 pr-3">
                  <ProgressBar tone={tone} value={progressByTone[tone]} aria-label={`${tone} progress`} />
                </td>
                <td className="py-2 pr-3">
                  <div className={cn("pl-2", toneStrip[tone])}>
                    <GroupTitle tone={tone} title="Group" className="mb-0" />
                  </div>
                </td>
                <td className="py-2">
                  <span aria-hidden="true" className={cn("inline-block size-2 rounded-full", toneFill[tone])} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Bell className="size-3.5" aria-hidden="true" /> Vivid fills are for bars, dots and strips only, never behind text.
      </p>
    </KitSection>
  )
}
