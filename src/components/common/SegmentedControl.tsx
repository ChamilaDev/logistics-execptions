import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

export type SegmentedOption<T extends string> = { value: T; label: string }

type SegmentedControlProps<T extends string> = {
  options: readonly SegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  "aria-label": string
  className?: string
}

/** Single-choice pill switch: raised track, selected option lifts onto bg-card. Always has a value. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  className,
  "aria-label": ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <ToggleGroup
      type="single"
      variant="segmented"
      value={value}
      aria-label={ariaLabel}
      onValueChange={(next) => {
        const match = options.find((option) => option.value === next)
        if (match) onValueChange(match.value)
      }}
      className={cn(className)}
    >
      {options.map((option) => (
        <ToggleGroupItem key={option.value} value={option.value}>
          {option.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
