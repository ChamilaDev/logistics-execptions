import { Badge } from "@/components/ui/badge"
import { readableTextClass } from "@/lib/color"
import { cn } from "@/lib/utils"
import type { Account } from "@/data/mock-data"

/** Rounded-square initials tile in the account's brand colour (data colour, not a theme colour). */
export function AccountTile({ account, size = "md", className }: { account: Account; size?: "md" | "lg"; className?: string }) {
  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: account.color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-xl font-heading font-semibold",
        size === "lg" ? "size-14 text-lg" : "size-10 text-[13px]",
        readableTextClass(account.color),
        className,
      )}
    >
      {account.initials}
    </span>
  )
}

const tierVariant = { "Key account": "brand", Priority: "primary", Standard: "default" } as const

export function TierChip({ tier }: { tier: Account["tier"] }) {
  return <Badge variant={tierVariant[tier]}>{tier}</Badge>
}
