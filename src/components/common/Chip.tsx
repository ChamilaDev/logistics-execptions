import type * as React from "react"

import { cn } from "@/lib/utils"

type ChipProps = React.ComponentProps<"span"> & {
  variant?: "default" | "primary"
}

const variants: Record<NonNullable<ChipProps["variant"]>, string> = {
  default: "bg-raised text-foreground",
  primary: "bg-primary-soft text-primary-text",
}

/** Fully round label for types, tiers and counts. Not for statuses: use StatusPill. */
export function Chip({ variant = "default", className, ...props }: ChipProps) {
  return (
    <span
      data-slot="chip"
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-medium whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
