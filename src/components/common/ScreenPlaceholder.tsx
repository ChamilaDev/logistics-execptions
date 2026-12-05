import { LayoutTemplate } from "lucide-react"

import { EmptyState } from "@/components/common/EmptyState"

type ScreenPlaceholderProps = { reference: string; note?: string }

/** Stand-in body for screens not built yet; names the reference design to build from. */
export function ScreenPlaceholder({ reference, note }: ScreenPlaceholderProps) {
  return (
    <EmptyState
      icon={LayoutTemplate}
      title="Screen coming next"
      description={
        <>
          Built from <code className="font-mono text-[12.5px] text-foreground">reference/{reference}</code>
          {note ? <span className="mt-1 block">{note}</span> : null}
        </>
      }
    />
  )
}
