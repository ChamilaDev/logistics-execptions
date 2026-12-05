import { useId } from "react"
import { ArrowUpDown, EyeOff, Filter, Layers, UserRound } from "lucide-react"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { personById } from "@/data/mock-data"
import { incidentStatus, type IncidentStatus } from "@/lib/status"
import { cn } from "@/lib/utils"
import {
  activeFilterCount,
  columnOptions,
  defaultFilters,
  groupOptions,
  hubOptions,
  sortOptions,
  statusOptions,
  UNASSIGNED,
  type BoardFilters,
  type ColumnKey,
  type GroupKey,
  type SortKey,
} from "./boardModel"

const activeClass = "bg-primary-soft text-primary-text hover:bg-primary-soft"

function toggle<T>(set: ReadonlySet<T>, value: T): Set<T> {
  const next = new Set(set)
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return next
}

// ---------- Person ----------
type PersonFilterProps = { ownerIds: string[]; value: ReadonlySet<string>; onChange: (v: Set<string>) => void }

export function PersonFilter({ ownerIds, value, onChange }: PersonFilterProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn(value.size > 0 && activeClass)}>
          <UserRound /> Person{value.size > 0 ? ` · ${value.size}` : ""}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Owner</DropdownMenuLabel>
        {[...ownerIds, UNASSIGNED].map((id) => {
          const person = id === UNASSIGNED ? null : personById(id)
          return (
            <DropdownMenuCheckboxItem
              key={id}
              checked={value.has(id)}
              onSelect={(e) => e.preventDefault()}
              onCheckedChange={() => onChange(toggle(value, id))}
              className="gap-2"
            >
              <PersonAvatar personId={person?.id ?? null} size="sm" tooltip={false} />
              {person?.name ?? "Unassigned"}
            </DropdownMenuCheckboxItem>
          )
        })}
        {value.size > 0 ? (
          <>
            <DropdownMenuSeparator />
            <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => onChange(new Set())}>
              Clear
            </Button>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ---------- Filter ----------
type FilterPopoverProps = { value: BoardFilters; onChange: (v: BoardFilters) => void }

export function FilterPopover({ value, onChange }: FilterPopoverProps) {
  const count = activeFilterCount(value)
  const id = useId()
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className={cn(count > 0 && activeClass)}>
          <Filter /> Filter{count > 0 ? ` · ${count}` : ""}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[340px] p-0">
        <div className="grid grid-cols-2 gap-4 p-4">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-xs font-semibold text-muted-foreground">Hub</legend>
            {hubOptions.map((o) => (
              <label key={o.value} htmlFor={`${id}-hub-${o.value}`} className="flex cursor-pointer items-center gap-2 text-sm">
                <Checkbox
                  id={`${id}-hub-${o.value}`}
                  checked={value.hubs.has(o.value)}
                  onCheckedChange={() => onChange({ ...value, hubs: toggle(value.hubs, o.value) })}
                />
                {o.label}
              </label>
            ))}
          </fieldset>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 text-xs font-semibold text-muted-foreground">Status</legend>
            {statusOptions.map((s: IncidentStatus) => (
              <label key={s} htmlFor={`${id}-status-${s}`} className="flex cursor-pointer items-center gap-2 text-sm">
                <Checkbox
                  id={`${id}-status-${s}`}
                  checked={value.statuses.has(s)}
                  onCheckedChange={() => onChange({ ...value, statuses: toggle(value.statuses, s) })}
                />
                <StatusPill tone={incidentStatus[s].tone} label={incidentStatus[s].label} />
              </label>
            ))}
          </fieldset>
        </div>
        <div className="flex justify-between gap-2 border-t px-4 py-2.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange({ hubs: new Set(hubOptions.map((o) => o.value)), statuses: new Set(statusOptions) })}
          >
            Show everything
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onChange(defaultFilters)}>
            Reset to default
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

// ---------- Sort ----------
export function SortMenu({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const label = sortOptions.find((o) => o.value === value)?.label
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn(value !== "breach" && activeClass)}>
          <ArrowUpDown /> Sort{value !== "breach" ? ` · ${label}` : ""}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Sort within groups</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={value} onValueChange={(v) => onChange(v as SortKey)}>
          {sortOptions.map((o) => (
            <DropdownMenuRadioItem key={o.value} value={o.value}>
              {o.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ---------- Group by ----------
export function GroupByMenu({ value, onChange }: { value: GroupKey; onChange: (v: GroupKey) => void }) {
  const label = groupOptions.find((o) => o.value === value)?.label
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm">
          <Layers /> Group by: {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-44">
        <DropdownMenuRadioGroup value={value} onValueChange={(v) => onChange(v as GroupKey)}>
          {groupOptions.map((o) => (
            <DropdownMenuRadioItem key={o.value} value={o.value}>
              {o.label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// ---------- Hide columns ----------
type ColumnsMenuProps = { hidden: ReadonlySet<ColumnKey>; onChange: (v: Set<ColumnKey>) => void }

export function ColumnsMenu({ hidden, onChange }: ColumnsMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn(hidden.size > 0 && activeClass)}>
          <EyeOff /> Hide columns{hidden.size > 0 ? ` · ${hidden.size}` : ""}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Show columns</DropdownMenuLabel>
        {columnOptions.map((o) => (
          <DropdownMenuCheckboxItem
            key={o.value}
            checked={!hidden.has(o.value)}
            onSelect={(e) => e.preventDefault()}
            onCheckedChange={() => onChange(toggle(hidden, o.value))}
          >
            {o.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
