import type * as React from "react"

import { cn } from "@/lib/utils"

type HintTone = "muted" | "danger" | "success"

type StatCardProps = {
  label: string
  value: React.ReactNode
  hint?: React.ReactNode
  /** Colour the hint red/green when it describes a change. */
  hintTone?: HintTone
  /** Colour the number itself (e.g. a breach count). */
  valueTone?: "default" | "danger" | "success" | "purple"
  /** Extra content between the number and the hint (e.g. a budget bar). */
  children?: React.ReactNode
  className?: string
}

const hintClasses: Record<HintTone, string> = {
  muted: "text-muted-foreground",
  danger: "text-danger-text font-medium",
  success: "text-success-text font-medium",
}

const valueClasses: Record<NonNullable<StatCardProps["valueTone"]>, string> = {
  default: "text-foreground",
  danger: "text-danger-text",
  success: "text-success-text",
  purple: "text-status-purple",
}

/** Label (12px muted) → number (Poppins 600, 32px) → hint line (12px). */
export function StatCard({ label, value, hint, hintTone = "muted", valueTone = "default", children, className }: StatCardProps) {
  return (
    <div
      data-slot="stat-card"
      className={cn("flex min-w-0 flex-col gap-1 rounded-xl border bg-card p-4 shadow-card md:p-5", className)}
    >
      <p className="truncate text-xs text-muted-foreground" title={label}>{label}</p>
      <p className={cn("mt-0.5 font-heading text-[32px] leading-10 font-semibold tracking-[-0.01em]", valueClasses[valueTone])}>
        {value}
      </p>
      {children}
      {hint ? <p className={cn("truncate text-xs", hintClasses[hintTone])}>{hint}</p> : null}
    </div>
  )
}
