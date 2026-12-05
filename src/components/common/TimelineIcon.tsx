import type { LucideIcon } from "lucide-react"

import { toneClasses, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"

type TimelineIconProps = {
  icon: LucideIcon
  tone: Tone
  /** Accessible name; omit when the event text next to it already says what happened. */
  label?: string
  className?: string
}

/** 32px circle with a soft tone background and a coloured stroke icon. */
export function TimelineIcon({ icon: Icon, tone, label, className }: TimelineIconProps) {
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("inline-flex size-8 shrink-0 items-center justify-center rounded-full", toneClasses[tone], className)}
    >
      <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
    </span>
  )
}
