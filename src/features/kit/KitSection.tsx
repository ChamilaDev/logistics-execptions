import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type KitSectionProps = { title: string; note?: string; children: ReactNode; className?: string }

export function KitSection({ title, note, children, className }: KitSectionProps) {
  return (
    <section className={cn("flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 shadow-card md:p-5", className)}>
      <div>
        <h2 className="text-base leading-6">{title}</h2>
        {note ? <p className="text-xs text-muted-foreground">{note}</p> : null}
      </div>
      {children}
    </section>
  )
}

export function KitRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}
