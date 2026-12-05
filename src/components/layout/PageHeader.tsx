import type * as React from "react"

import { Chip } from "@/components/common/Chip"
import { cn } from "@/lib/utils"

type PageHeaderProps = {
  title: string
  /** Shown as a chip after the title, e.g. 27. */
  count?: number | string
  subtitle?: React.ReactNode
  /** Right-aligned buttons. */
  actions?: React.ReactNode
  className?: string
}

/** H1 + optional count chip, subtitle line and actions slot. */
export function PageHeader({ title, count, subtitle, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <h1 className="truncate">{title}</h1>
          {count !== undefined ? <Chip aria-label={`${count} items`}>{count}</Chip> : null}
        </div>
        {subtitle ? <p className="mt-1 text-muted-foreground">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  )
}
