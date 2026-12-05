import { useEffect, useState } from "react"

import { NOW } from "@/data/mock-data"
import { cn } from "@/lib/utils"

const DEMO_START = Date.parse(NOW)
const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "Europe/Amsterdam",
})

/** "Live · 14:20 CET": starts at the demo's "now" and advances in real time. */
export function LiveClock({ className }: { className?: string }) {
  const [mountedAt] = useState(() => Date.now())
  const [now, setNow] = useState(mountedAt)

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 15_000)
    return () => window.clearInterval(id)
  }, [])

  const time = format.format(DEMO_START + (now - mountedAt))

  return (
    <span
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border bg-panel px-2.5 text-xs font-medium whitespace-nowrap",
        className
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-vivid-green" />
      <span>
        Live · <time>{time}</time> CET
      </span>
    </span>
  )
}
