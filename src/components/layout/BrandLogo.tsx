import { cn } from "@/lib/utils"

/** 30px rounded square in brand colour with a white wave and dot (reference/Topbar.dc.html). */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" className={cn("size-[30px] shrink-0", className)}>
      <rect width="30" height="30" rx="8" className="fill-brand" />
      <path
        d="M6 19c3-6 6-6 9 0s6 6 9 0"
        fill="none"
        className="stroke-white"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="15" cy="10" r="2.4" className="fill-white" />
    </svg>
  )
}
