import { people } from "@/data/mock-data"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { cn } from "@/lib/utils"

type AvatarStackProps = {
  personIds: readonly string[]
  /** How many avatars to show before the "+N" bubble. */
  max?: number
  size?: "sm" | "md"
  className?: string
}

/** Overlapping avatars (-6px, so initials stay readable) with a card-coloured ring and a "+N" overflow bubble. */
export function AvatarStack({ personIds, max = 3, size = "md", className }: AvatarStackProps) {
  const shown = personIds.slice(0, max)
  const hidden = personIds.slice(max)
  const hiddenNames = hidden
    .map((id) => people.find((p) => p.id === id)?.name)
    .filter((name): name is string => Boolean(name))

  return (
    <div className={cn("flex items-center", className)}>
      {shown.map((id, i) => (
        <PersonAvatar key={id} personId={id} size={size} ringed className={cn(i > 0 && "-ml-1.5")} />
      ))}
      {hidden.length > 0 ? (
        <span
          role="img"
          aria-label={`${hidden.length} more: ${hiddenNames.join(", ")}`}
          title={hiddenNames.join(", ")}
          className={cn(
            "-ml-1.5 inline-flex shrink-0 items-center justify-center rounded-full bg-raised font-semibold text-foreground border-2 border-card",
            size === "sm" ? "size-6 text-[10px]" : "size-7 text-[11px]"
          )}
        >
          +{hidden.length}
        </span>
      ) : null}
    </div>
  )
}
