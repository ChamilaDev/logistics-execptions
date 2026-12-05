import { useMemo, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { Columns3, Download, GanttChart, MapPin, Plus, Search, SearchX, Workflow, X } from "lucide-react"
import { toast } from "sonner"

import { AvatarStack } from "@/components/common/AvatarStack"
import { Chip } from "@/components/common/Chip"
import { EmptyState } from "@/components/common/EmptyState"
import { savedViews } from "@/components/layout/navigation"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { currentUserId, incidents, incidentTotals, people, type Incident } from "@/data/mock-data"
import { incidentStatus } from "@/lib/status"
import { BulkActionBar } from "./board/BulkActionBar"
import { IncidentGroupTable } from "./board/IncidentGroupTable"
import { ColumnsMenu, FilterPopover, GroupByMenu, PersonFilter, SortMenu } from "./board/ToolbarMenus"
import {
  defaultFilters,
  filterSummary,
  groupIncidents,
  hubOptions,
  isDefaultFilters,
  matchesHub,
  matchesPerson,
  matchesSearch,
  savedViewMatchers,
  sortIncidents,
  statusOptions,
  type BoardFilters,
  type ColumnKey,
  type GroupKey,
  type SortKey,
} from "./board/boardModel"
import { useNewIncidentSheet } from "./new/useNewIncidentSheet"

type Override = Partial<Pick<Incident, "ownerId" | "status">>

// The desk, with the three people in the reference first.
const deskIds = ["av", "tw", "lh", ...people.filter((p) => p.team.startsWith("Disruption Desk") || p.role === "Operations Manager").map((p) => p.id).filter((id) => !["av", "tw", "lh"].includes(id))]

const otherViews = [
  { value: "kanban", label: "Kanban", icon: Columns3 },
  { value: "timeline", label: "Timeline", icon: GanttChart },
  { value: "hub", label: "By hub", icon: MapPin },
] as const

export function IncidentsPage() {
  const [params] = useSearchParams()
  const view = savedViews.find((v) => v.view === params.get("view"))
  const { setOpen: setSheetOpen } = useNewIncidentSheet()

  const [tab, setTab] = useState("table")
  const [query, setQuery] = useState("")
  const [persons, setPersons] = useState<ReadonlySet<string>>(() => new Set())
  const [filters, setFilters] = useState<BoardFilters>(defaultFilters)
  const [sort, setSort] = useState<SortKey>("breach")
  const [groupBy, setGroupBy] = useState<GroupKey>("severity")
  const [hidden, setHidden] = useState<ReadonlySet<ColumnKey>>(() => new Set())
  const [selected, setSelected] = useState<ReadonlySet<string>>(() => new Set())
  const [overrides, setOverrides] = useState<Record<string, Override>>({})

  const rows = useMemo(() => incidents.map((i) => ({ ...i, ...overrides[i.id] })), [overrides])
  const ownerIds = useMemo(
    () => [...new Set(incidents.map((i) => i.ownerId).filter((id): id is string => id !== null))],
    []
  )

  // Everything except the status filter (the resolved group ignores it).
  const base = rows.filter(
    (i) =>
      matchesSearch(i, query) &&
      matchesPerson(i, persons) &&
      matchesHub(i, filters) &&
      (!view || (savedViewMatchers[view.view]?.(i, currentUserId) ?? true))
  )
  const sorted = sortIncidents(base, sort)
  const groups = groupIncidents(sorted.filter((i) => filters.statuses.has(i.status)), groupBy)
  const resolved = { key: "resolved", title: "Resolved today", tone: "green" as const, total: incidentTotals.resolvedToday, rows: sorted.filter((i) => i.status === "resolved") }

  const narrowed = Boolean(query.trim()) || persons.size > 0 || !isDefaultFilters(filters) || Boolean(view)
  const visibleIds = new Set([...groups.flatMap((g) => g.rows), ...resolved.rows].map((r) => r.id))
  const selectedVisible = [...selected].filter((id) => visibleIds.has(id))
  const nothingMatches = groups.every((g) => g.rows.length === 0) && resolved.rows.length === 0
  const summary = filterSummary(filters)

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  const toggleAll = (ids: string[], checked: boolean) =>
    setSelected((prev) => {
      const next = new Set(prev)
      ids.forEach((id) => (checked ? next.add(id) : next.delete(id)))
      return next
    })

  const applyToSelected = (make: (i: Incident) => Override) => {
    setOverrides((prev) => {
      const next = { ...prev }
      rows.filter((r) => selectedVisible.includes(r.id)).forEach((r) => (next[r.id] = { ...next[r.id], ...make(r) }))
      return next
    })
    setSelected(new Set())
  }

  const clearAll = () => {
    setQuery("")
    setPersons(new Set())
    setFilters({ hubs: new Set(hubOptions.map((o) => o.value)), statuses: new Set(statusOptions) })
  }

  return (
    <Page title="Incidents" className="gap-4 md:pt-6">
      <PageHeader
        className="items-center"
        title="Incidents"
        count={`${incidentTotals.open} open`}
        subtitle={
          view ? (
            <span className="inline-flex items-center gap-2">
              Saved view
              <Chip variant="primary">
                {view.label}
                <Link to="/incidents" aria-label={`Clear saved view ${view.label}`} className="-mr-1 rounded-full hover:text-foreground">
                  <X />
                </Link>
              </Chip>
            </span>
          ) : undefined
        }
        actions={
          <>
            <AvatarStack personIds={deskIds} max={3} className="mr-1" />
            <Button variant="secondary" onClick={() => toast("Automations are not part of the demo.")}>
              <Workflow /> Automations
            </Button>
            <Button variant="secondary" onClick={() => toast("Export started", { description: "Demo only: no file is created." })}>
              <Download /> Export
            </Button>
          </>
        }
      />

      <Tabs value={tab} onValueChange={setTab} className="gap-4">
        <div className="flex items-end gap-6 border-b">
          <TabsList className="w-auto border-b-0">
            <TabsTrigger value="table">Main table</TabsTrigger>
            {otherViews.map((v) => (
              <TabsTrigger key={v.value} value={v.value}>
                {v.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <button
            type="button"
            onClick={() => toast("Custom views are not part of the demo.")}
            className="mb-px inline-flex h-10 cursor-pointer items-center gap-1 text-sm font-medium text-primary-text hover:underline"
          >
            <Plus className="size-4" aria-hidden="true" /> Add view
          </button>
        </div>

        <TabsContent value="table" className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => setSheetOpen(true)}>
              <Plus /> New incident
            </Button>
            <label className="flex h-8 w-[220px] items-center gap-1.5 rounded-md border border-input bg-card px-2.5 text-muted-foreground shadow-xs focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
              <Search className="size-4 shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search incidents"
                placeholder="Search"
                className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
            </label>
            <PersonFilter ownerIds={ownerIds} value={persons} onChange={setPersons} />
            <FilterPopover value={filters} onChange={setFilters} />
            <SortMenu value={sort} onChange={setSort} />
            <GroupByMenu value={groupBy} onChange={setGroupBy} />
            <ColumnsMenu hidden={hidden} onChange={setHidden} />
            {summary ? <span className="ml-auto text-xs text-muted-foreground">{summary}</span> : null}
          </div>

          {nothingMatches ? (
            <EmptyState
              icon={SearchX}
              title="No incidents match"
              description="Try a different search, or clear the person and filter settings."
              action={
                <Button variant="secondary" onClick={clearAll}>
                  Clear search and filters
                </Button>
              }
            />
          ) : (
            <div className="flex flex-col gap-7">
              {groups.map((g) => (
                <IncidentGroupTable
                  key={g.key}
                  group={g}
                  showTotal={!narrowed}
                  hidden={hidden}
                  selected={selected}
                  onToggle={toggle}
                  onToggleAll={toggleAll}
                  onAdd={() => setSheetOpen(true)}
                />
              ))}
              <IncidentGroupTable
                group={resolved}
                showTotal={!narrowed}
                hidden={hidden}
                selected={selected}
                onToggle={toggle}
                onToggleAll={toggleAll}
                collapsible
              />
            </div>
          )}

          {selectedVisible.length > 0 ? (
            <BulkActionBar
              count={selectedVisible.length}
              onAssignToMe={() => {
                const n = selectedVisible.length
                applyToSelected((i) => ({ ownerId: currentUserId, status: i.status === "needs_owner" ? "working" : i.status }))
                toast.success(`${n} incident${n === 1 ? "" : "s"} assigned to you`)
              }}
              onSetStatus={(status) => {
                const n = selectedVisible.length
                applyToSelected(() => ({ status }))
                toast.success(`${n} incident${n === 1 ? "" : "s"} moved to ${incidentStatus[status].label}`)
              }}
              onExport={() => toast("Export started", { description: `${selectedVisible.length} incidents · demo only` })}
              onClear={() => setSelected(new Set())}
            />
          ) : null}
        </TabsContent>

        {otherViews.map((v) => (
          <TabsContent key={v.value} value={v.value}>
            <EmptyState
              icon={v.icon}
              title={`${v.label} view is on its way`}
              description="Only the main table is part of this demo."
              action={
                <Button variant="secondary" onClick={() => setTab("table")}>
                  Back to main table
                </Button>
              }
            />
          </TabsContent>
        ))}
      </Tabs>
    </Page>
  )
}
