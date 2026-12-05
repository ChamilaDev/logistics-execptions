import { useMemo, useState } from "react"
import { Building2, Clock, Download, Layers, Route, Search, SearchX, Ship, Upload, X } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { EmptyState } from "@/components/common/EmptyState"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { accountById, shipmentCounts, shipments, workspace } from "@/data/mock-data"
import { shipmentStatus, type ShipmentStatus } from "@/lib/status"
import { cn } from "@/lib/utils"
import { FilterMenu, activeToolClass } from "@/components/common/FilterMenu"
import { ShipmentGroupTable } from "./ShipmentGroupTable"
import { cardStatuses, emptyFilters, groupShipments, matches, type GroupBy, type ShipmentFilters } from "./shipmentsModel"

const uniq = (values: string[]) => [...new Set(values)].sort((a, b) => a.localeCompare(b))
const accountOptions = uniq(shipments.map((s) => s.accountId)).map((id) => ({ value: id, label: accountById(id).name }))
const carrierOptions = uniq(shipments.map((s) => s.carrier)).map((c) => ({ value: c, label: c }))
const laneOptions = uniq(shipments.map((s) => s.lane)).map((l) => ({ value: l, label: l }))
const groupLabels: Record<GroupBy, string> = { mode: "Mode", status: "Status", none: "None" }

export function ShipmentsPage() {
  const [filters, setFilters] = useState<ShipmentFilters>(emptyFilters)
  const [groupBy, setGroupBy] = useState<GroupBy>("mode")
  const set = <K extends keyof ShipmentFilters>(key: K, value: ShipmentFilters[K]) => setFilters((f) => ({ ...f, [key]: value }))

  const rows = useMemo(() => shipments.filter((s) => matches(s, filters)), [filters])
  const filtered =
    filters.status !== null ||
    filters.query.trim() !== "" ||
    filters.accounts.size + filters.carriers.size + filters.lanes.size > 0 ||
    filters.next48h
  const groups = useMemo(() => groupShipments(rows, groupBy, filtered), [rows, groupBy, filtered])

  return (
    <Page title="Shipments" className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h1>Shipments</h1>
          <Chip>{workspace.shipmentsMoving.toLocaleString("en-GB")} moving</Chip>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => toast("Import from TMS started", { description: "Demo only: nothing is imported." })}>
            <Upload aria-hidden="true" />
            Import from TMS
          </Button>
          <Button variant="secondary" onClick={() => toast("Export started", { description: "Demo only: no file is created." })}>
            <Download aria-hidden="true" />
            Export
          </Button>
        </div>
      </div>

      <div role="group" aria-label="Filter by status" className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {cardStatuses.map((st) => (
          <StatusCard
            key={st}
            status={st}
            active={filters.status === st}
            onClick={() => set("status", filters.status === st ? null : st)}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-8 w-[220px] items-center gap-1.5 rounded-md border border-input bg-card px-2.5 text-muted-foreground shadow-xs focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => set("query", e.target.value)}
            aria-label="Search shipments"
            placeholder="Search"
            className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
        <FilterMenu
          label="Account"
          icon={Building2}
          options={accountOptions}
          value={filters.accounts}
          onChange={(v) => set("accounts", v)}
        />
        <FilterMenu label="Carrier" icon={Ship} options={carrierOptions} value={filters.carriers} onChange={(v) => set("carriers", v)} />
        <FilterMenu label="Lane" icon={Route} options={laneOptions} value={filters.lanes} onChange={(v) => set("lanes", v)} />
        <Button
          variant="ghost"
          size="sm"
          aria-pressed={filters.next48h}
          className={cn(filters.next48h && activeToolClass)}
          onClick={() => set("next48h", !filters.next48h)}
        >
          <Clock aria-hidden="true" />
          Arriving: next 48 h
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <Layers aria-hidden="true" />
              Group by: {groupLabels[groupBy]}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Group by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={groupBy} onValueChange={(v) => setGroupBy(v as GroupBy)}>
              {(Object.keys(groupLabels) as GroupBy[]).map((g) => (
                <DropdownMenuRadioItem key={g} value={g}>
                  {groupLabels[g]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        {filtered ? (
          <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground" onClick={() => setFilters(emptyFilters)}>
            <X aria-hidden="true" />
            Clear filters
          </Button>
        ) : null}
      </div>

      {groups.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No shipments match"
          description="Try another status, or clear the filters."
          action={
            <Button variant="secondary" onClick={() => setFilters(emptyFilters)}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-6">
          {groups.map((g) => (
            <ShipmentGroupTable key={g.key} group={g} />
          ))}
        </div>
      )}
    </Page>
  )
}

function StatusCard({ status, active, onClick }: { status: ShipmentStatus; active: boolean; onClick: () => void }) {
  const { label, tone } = shipmentStatus[status]
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex items-center justify-between gap-2 rounded-xl border bg-card px-4 py-3 text-left shadow-card transition-colors outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
        active && "border-primary bg-primary-soft ring-1 ring-primary hover:bg-primary-soft",
      )}
    >
      <span className={cn("font-medium", active && "text-primary-text")}>{label}</span>
      <StatusPill tone={tone} label={shipmentCounts[status].toLocaleString("en-GB")} />
    </button>
  )
}
