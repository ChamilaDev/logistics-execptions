import { personById } from "@/data/mock-data"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { readableTextClass } from "@/lib/color"
import { cn } from "@/lib/utils"

type AvatarSize = "sm" | "md" | "lg"

const sizes: Record<AvatarSize, string> = {
  sm: "size-6 text-[10px]",
  md: "size-7 text-[11px]",
  lg: "size-8 text-xs",
}

type PersonAvatarProps = {
  /** Person id from mock data; null or unknown renders the unassigned state. */
  personId: string | null
  size?: AvatarSize
  /** Show the name in a tooltip on hover. */
  tooltip?: boolean
  /** Adds a ring in the card colour so overlapping avatars separate (AvatarStack). */
  ringed?: boolean
  className?: string
}

/** 28px circle with initials on the person's colour. Unassigned = dashed border with "?". */
export function PersonAvatar({ personId, size = "md", tooltip = true, ringed = false, className }: PersonAvatarProps) {
  const person = personById(personId)

  if (!person) {
    return (
      <span
        role="img"
        aria-label="Unassigned"
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border border-dashed border-input bg-raised font-semibold text-muted-foreground",
          sizes[size],
          className
        )}
      >
        ?
      </span>
    )
  }

  const avatar = (
    <span
      role="img"
      aria-label={person.name}
      // Colour is per-person data (mock-data.ts), not a design token.
      style={{ backgroundColor: person.color }}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none",
        readableTextClass(person.color),
        ringed && "border-2 border-card",
        sizes[size],
        className
      )}
    >
      <span aria-hidden="true">{person.initials}</span>
    </span>
  )

  if (!tooltip) return avatar

  return (
    <Tooltip>
      <TooltipTrigger asChild>{avatar}</TooltipTrigger>
      <TooltipContent>{person.name}</TooltipContent>
    </Tooltip>
  )
}
