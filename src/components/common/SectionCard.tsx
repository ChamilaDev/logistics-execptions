import { useId, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type SectionCardProps = {
  title: string
  /** Optional right-side link, chip or button. */
  action?: ReactNode
  description?: ReactNode
  children?: ReactNode
  className?: string
  contentClassName?: string
}

/** Card with an H3 title and an optional action on the right. */
export function SectionCard({ title, action, description, children, className, contentClassName }: SectionCardProps) {
  const titleId = useId()
  return (
    <section
      aria-labelledby={titleId}
      data-slot="section-card"
      className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-card md:p-5", className)}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 id={titleId}>{title}</h3>
          {description ? <p className="mt-0.5 text-[13px] text-muted-foreground">{description}</p> : null}
        </div>
        {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
      </header>
      {children !== undefined ? <div className={cn("min-w-0", contentClassName)}>{children}</div> : null}
    </section>
  )
}
