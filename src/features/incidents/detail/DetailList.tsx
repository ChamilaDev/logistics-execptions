import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

export type DetailItem = { label: string; value: ReactNode; mono?: boolean; valueClassName?: string }

type DetailListProps = { items: readonly DetailItem[]; align?: "left" | "right"; className?: string }

/** Two-column label/value list (muted labels), as used in incident side cards. */
export function DetailList({ items, align = "left", className }: DetailListProps) {
  return (
    <dl className={cn("grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[13px]", className)}>
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-muted-foreground">{item.label}</dt>
          <dd className={cn(align === "right" && "text-right", item.mono && "font-mono text-xs leading-5", item.valueClassName)}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
