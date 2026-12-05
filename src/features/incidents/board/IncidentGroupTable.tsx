import { useId, useState } from "react"
import { Link } from "react-router-dom"
import { Plus } from "lucide-react"

import { GroupStripCell, GroupTitle } from "@/components/common/GroupedTable"
import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accountById, eur, type Incident } from "@/data/mock-data"
import { incidentStatus, toneClasses, toneStrip, type IncidentStatus } from "@/lib/status"
import { cn } from "@/lib/utils"
import { columnOptions, toMinutes, type BoardGroup, type ColumnKey } from "./boardModel"

type IncidentGroupTableProps = {
  group: BoardGroup
  /** Show "9 incidents · showing 5" (default view) instead of the plain match count. */
  showTotal: boolean
  hidden: ReadonlySet<ColumnKey>
  selected: ReadonlySet<string>
  onToggle: (id: string) => void
  onToggleAll: (ids: string[], checked: boolean) => void
  onAdd?: () => void
  collapsible?: boolean
}

// Shared widths so every group's columns line up (table-layout: fixed).
const columnWidths: Record<ColumnKey | "select" | "incident", string> = {
  select: "4%",
  incident: "27%",
  account: "15%",
  location: "15%",
  status: "13%",
  owner: "6%",
  breach: "7.5%",
  exposure: "7%",
  updated: "6.5%",
}

function plural(n: number) {
  return `${n} incident${n === 1 ? "" : "s"}`
}

function Cell({ column, incident }: { column: ColumnKey; incident: Incident }) {
  switch (column) {
    case "account":
      return <TableCell className="truncate">{accountById(incident.accountId).name}</TableCell>
    case "location":
      return (
        <TableCell className="truncate" title={incident.location}>
          {incident.location}
        </TableCell>
      )
    case "status":
      return (
        <TableCell className="px-2 text-center">
          <IncidentStatusPill status={incident.status} />
        </TableCell>
      )
    case "owner":
      return (
        <TableCell>
          <div className="flex justify-center">
            <PersonAvatar personId={incident.ownerId} />
          </div>
        </TableCell>
      )
    case "breach":
      return (
        <TableCell
          className={cn(
            "text-center tabular-nums",
            !incident.breachIn && "text-muted-foreground",
            incident.severity === "critical" && incident.breachIn && "font-semibold text-danger-text"
          )}
        >
          {incident.breachIn ?? "—"}
        </TableCell>
      )
    case "exposure":
      return <TableCell className="text-center tabular-nums">{eur(incident.exposure)}</TableCell>
    case "updated":
      return <TableCell className="text-center text-muted-foreground">{incident.updated}</TableCell>
  }
}

function SummaryRow({ group, columns }: { group: BoardGroup; columns: ColumnKey[] }) {
  const counts = new Map<IncidentStatus, number>()
  group.rows.forEach((r) => counts.set(r.status, (counts.get(r.status) ?? 0) + 1))
  const soonest = group.rows.reduce<Incident | null>(
    (best, r) => (r.breachIn && (!best || toMinutes(r.breachIn) < toMinutes(best.breachIn)) ? r : best),
    null
  )
  const exposure = group.rows.reduce((sum, r) => sum + r.exposure, 0)
  const summary = [...counts].map(([s, n]) => `${n} ${incidentStatus[s].label.toLowerCase()}`).join(", ")

  return (
    <TableRow className="bg-raised hover:bg-raised">
      <GroupStripCell tone={group.tone} />
      <TableCell>
        <span className="sr-only">Group summary</span>
      </TableCell>
      {columns.map((c) => {
        if (c === "status")
          return (
            <TableCell key={c} className="px-2">
              <div role="img" aria-label={`Status mix: ${summary}`} className="flex h-5 gap-px overflow-hidden rounded-sm">
                {[...counts].map(([s, n]) => (
                  <span key={s} title={`${incidentStatus[s].label}: ${n}`} style={{ flexGrow: n }} className={toneClasses[incidentStatus[s].tone]} />
                ))}
              </div>
            </TableCell>
          )
        if (c === "breach")
          return (
            <TableCell key={c} className="text-center text-xs leading-4 text-muted-foreground">
              {soonest ? (
                <>
                  <span className="block">soonest</span>
                  <span className="font-medium text-foreground">{soonest.breachIn}</span>
                </>
              ) : null}
            </TableCell>
          )
        if (c === "exposure")
          return (
            <TableCell key={c} className="text-center font-semibold tabular-nums">
              {eur(exposure)}
            </TableCell>
          )
        return <TableCell key={c} />
      })}
    </TableRow>
  )
}

/** One group of the incidents board: coloured title, strip, checkboxes and a summary row. */
export function IncidentGroupTable({
  group,
  showTotal,
  hidden,
  selected,
  onToggle,
  onToggleAll,
  onAdd,
  collapsible = false,
}: IncidentGroupTableProps) {
  const [open, setOpen] = useState(!collapsible)
  const bodyId = useId()
  const columns = columnOptions.map((o) => o.value).filter((c) => !hidden.has(c))
  const ids = group.rows.map((r) => r.id)
  const selectedCount = ids.filter((id) => selected.has(id)).length
  const allChecked = ids.length > 0 && selectedCount === ids.length
  const n = group.rows.length
  const meta =
    showTotal && group.total !== undefined && group.total > n ? `${plural(group.total)} · showing ${n}` : plural(n)

  return (
    <section aria-label={group.title}>
      <GroupTitle
        tone={group.tone}
        title={group.title}
        meta={meta}
        collapsible={collapsible ? { open, onOpenChange: setOpen, controls: bodyId } : undefined}
      />
      <div id={bodyId} hidden={!open}>
        <Table className="min-w-[1100px] table-fixed">
          <colgroup>
            <col style={{ width: columnWidths.select }} />
            <col style={{ width: columnWidths.incident }} />
            {columns.map((c) => (
              <col key={c} style={{ width: columnWidths[c] }} />
            ))}
          </colgroup>
          <TableHeader>
            <TableRow>
              <TableHead className={toneStrip[group.tone]}>
                <Checkbox
                  aria-label={`Select all in ${group.title}`}
                  disabled={n === 0}
                  checked={allChecked ? true : selectedCount > 0 ? "indeterminate" : false}
                  onCheckedChange={() => onToggleAll(ids, !allChecked)}
                />
              </TableHead>
              <TableHead>Incident</TableHead>
              {columnOptions
                .filter((o) => !hidden.has(o.value))
                .map((o) => (
                  <TableHead
                    key={o.value}
                    className={cn(
                      o.value === "account" || o.value === "location" ? "text-left" : "text-center"
                    )}
                  >
                    {o.label}
                  </TableHead>
                ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {group.rows.map((incident) => {
              const isSelected = selected.has(incident.id)
              return (
                <TableRow key={incident.id} data-state={isSelected ? "selected" : undefined}>
                  <GroupStripCell tone={group.tone}>
                    <Checkbox
                      aria-label={`Select ${incident.id}`}
                      checked={isSelected}
                      onCheckedChange={() => onToggle(incident.id)}
                    />
                  </GroupStripCell>
                  <TableCell className="truncate" title={`${incident.id} · ${incident.title} · ${incident.shipmentId}`}>
                    <Link
                      to={`/incidents/${incident.id}`}
                      className="font-semibold text-foreground outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/40"
                    >
                      {incident.id} · {incident.title}
                    </Link>
                    <span className="ml-1.5 text-xs text-muted-foreground">{incident.shipmentId}</span>
                  </TableCell>
                  {columns.map((c) => (
                    <Cell key={c} column={c} incident={incident} />
                  ))}
                </TableRow>
              )
            })}
            {n === 0 ? (
              <TableRow className="hover:bg-transparent">
                <GroupStripCell tone={group.tone} />
                <TableCell colSpan={columns.length + 1} className="text-muted-foreground">
                  No incidents in this group match the current filters.
                </TableCell>
              </TableRow>
            ) : (
              <SummaryRow group={group} columns={columns} />
            )}
          </TableBody>
        </Table>
        {onAdd ? (
          <Button variant="ghost" size="sm" className="mt-1.5 text-muted-foreground" onClick={onAdd}>
            <Plus /> Add incident
          </Button>
        ) : null}
      </div>
    </section>
  )
}
