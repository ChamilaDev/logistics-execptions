import type * as React from "react"
import { ChevronRight } from "lucide-react"

import { TableCell } from "@/components/ui/table"
import { toneStrip, toneText, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"

type GroupTitleProps = {
  tone: Tone
  title: string
  /** e.g. "3 incidents" */
  meta?: React.ReactNode
  /** Makes the title a disclosure button. */
  collapsible?: { open: boolean; onOpenChange: (open: boolean) => void; controls?: string }
  className?: string
}

/** Coloured group title (Poppins 16/600) above a grouped table. */
export function GroupTitle({ tone, title, meta, collapsible, className }: GroupTitleProps) {
  const heading = (
    <span className={cn("font-heading text-base leading-6 font-semibold", toneText[tone])}>{title}</span>
  )

  return (
    <div className={cn("mb-2 flex items-center gap-2", className)}>
      {collapsible ? (
        <button
          type="button"
          aria-expanded={collapsible.open}
          aria-controls={collapsible.controls}
          onClick={() => collapsible.onOpenChange(!collapsible.open)}
          className={cn(
            "-ml-1 inline-flex cursor-pointer items-center gap-1 rounded-md px-1 outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
            toneText[tone]
          )}
        >
          <ChevronRight
            aria-hidden="true"
            className={cn("size-4 transition-transform", collapsible.open && "rotate-90")}
          />
          {heading}
        </button>
      ) : (
        <h3 className="contents">{heading}</h3>
      )}
      {meta ? <span className="text-xs text-muted-foreground">{meta}</span> : null}
    </div>
  )
}

type GroupStripCellProps = React.ComponentProps<typeof TableCell> & { tone: Tone }

/** First cell of each row in a grouped table: carries the 4px vivid strip. */
export function GroupStripCell({ tone, className, ...props }: GroupStripCellProps) {
  return <TableCell className={cn(toneStrip[tone], className)} {...props} />
}
