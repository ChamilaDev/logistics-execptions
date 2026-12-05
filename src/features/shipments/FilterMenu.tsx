import type { LucideIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export const activeToolClass = "bg-primary-soft text-primary-text hover:bg-primary-soft"

type FilterMenuProps = {
  label: string
  icon: LucideIcon
  options: readonly { value: string; label: string }[]
  value: ReadonlySet<string>
  onChange: (value: Set<string>) => void
}

/** Ghost toolbar button with a multi-select checkbox menu ("Account · 2" when active). */
export function FilterMenu({ label, icon: Icon, options, value, onChange }: FilterMenuProps) {
  const toggle = (v: string) => {
    const next = new Set(value)
    if (next.has(v)) next.delete(v)
    else next.add(v)
    onChange(next)
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn(value.size > 0 && activeToolClass)}>
          <Icon aria-hidden="true" />
          {label}
          {value.size > 0 ? ` · ${value.size}` : ""}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">{label}</DropdownMenuLabel>
        {options.map((o) => (
          <DropdownMenuCheckboxItem
            key={o.value}
            checked={value.has(o.value)}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={() => toggle(o.value)}
          >
            {o.label}
          </DropdownMenuCheckboxItem>
        ))}
        {value.size > 0 ? (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => onChange(new Set())}>Clear</DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
