import type * as React from "react"

import { toneClasses, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"

type StatusPillProps = Omit<React.ComponentProps<"span">, "children"> & {
  tone: Tone
  label: string
}

/** Soft tinted pill with a 6px dot. Every status and severity renders through this. */
export function StatusPill({ tone, label, className, ...props }: StatusPillProps) {
  return (
    <span
      data-slot="status-pill"
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-sm px-2.5 text-xs font-semibold whitespace-nowrap",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {label}
    </span>
  )
}
