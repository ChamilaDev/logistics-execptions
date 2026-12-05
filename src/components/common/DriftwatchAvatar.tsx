import { cn } from "@/lib/utils"

const sizes = { sm: "size-6 text-[10px]", md: "size-7 text-[11px]", lg: "size-8 text-[11px]" } as const

/** Avatar for automatic actions taken by Driftwatch itself. */
export function DriftwatchAvatar({ size = "md", className }: { size?: keyof typeof sizes; className?: string }) {
  return (
    <span
      role="img"
      aria-label="Driftwatch"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-soft font-heading font-semibold text-brand",
        sizes[size],
        className,
      )}
    >
      DW
    </span>
  )
}
