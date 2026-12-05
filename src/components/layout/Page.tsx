import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type PageProps = {
  /** Document title; " — Driftwatch" is appended. */
  title: string
  children: ReactNode
  /** Drop the default padding (full-bleed screens such as the network map, or nested layouts). */
  bare?: boolean
  className?: string
}

/** Standard page padding inside the main panel: 32px sides, 28px top (DESIGN.md §4). */
export function Page({ title, children, bare = false, className }: PageProps) {
  return (
    <div className={cn(!bare && "flex flex-col gap-6 px-6 pt-6 pb-10 md:px-8 md:pt-7", className)}>
      <title>{`${title} — Driftwatch`}</title>
      {children}
    </div>
  )
}
