import { Link } from "react-router-dom"

import { GroupStripCell, GroupTitle } from "@/components/common/GroupedTable"
import { ProgressBar } from "@/components/common/ProgressBar"
import { StatusPill } from "@/components/common/StatusPill"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accountById } from "@/data/mock-data"
import { shipmentStatus, toneStrip } from "@/lib/status"
import { cn } from "@/lib/utils"
import type { ShipmentGroup } from "./shipmentsModel"

// Shared widths so every group's columns line up.
const cols = ["22%", "14%", "15%", "11%", "14%", "10%", "8%", "6%"]

export function ShipmentGroupTable({ group }: { group: ShipmentGroup }) {
  const titleId = `ship-group-${group.key}`
  return (
    <section aria-labelledby={titleId}>
      <div id={titleId}>
        <GroupTitle tone={group.tone} title={group.label} meta={group.meta} />
      </div>
      <Table className="min-w-[1100px] table-fixed">
        <colgroup>
          {cols.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <TableHeader>
          <TableRow>
            <TableHead className={cn("text-left", toneStrip[group.tone])}>Shipment</TableHead>
            <TableHead>Account</TableHead>
            <TableHead className="text-left">Lane</TableHead>
            <TableHead className="text-center">Carrier</TableHead>
            <TableHead className="text-center">Journey</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-center">ETA</TableHead>
            <TableHead className="text-center">Incident</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {group.rows.map((s) => {
            const status = shipmentStatus[s.status]
            return (
              <TableRow key={s.id}>
                <GroupStripCell tone={group.tone} className="truncate">
                  <b className="font-semibold">{s.id}</b> <span className="font-mono text-xs text-muted-foreground">{s.equipment}</span>
                </GroupStripCell>
                <TableCell className="truncate">{accountById(s.accountId).name}</TableCell>
                <TableCell className="truncate">{s.lane}</TableCell>
                <TableCell className="truncate text-center">{s.carrier}</TableCell>
                <TableCell>
                  <ProgressBar value={s.progress} tone={status.tone} aria-label={`${s.id} journey ${s.progress}% complete`} />
                </TableCell>
                <TableCell className="px-2 text-center">
                  <StatusPill tone={status.tone} label={status.label} />
                </TableCell>
                <TableCell className="text-center whitespace-nowrap">{s.eta}</TableCell>
                <TableCell className="text-center">
                  {s.incidentId ? (
                    <Link to={`/incidents/${s.incidentId}`} className="text-primary-text hover:underline">
                      {s.incidentId}
                    </Link>
                  ) : (
                    <span className="text-muted-foreground">
                      —<span className="sr-only">No incident</span>
                    </span>
                  )}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </section>
  )
}
