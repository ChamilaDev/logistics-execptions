import { Link } from "react-router-dom"

import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { personById } from "@/data/mock-data"
import type { accountIncidents } from "./accountContext"

type Row = ReturnType<typeof accountIncidents>[number]

export function AccountIncidentsTable({ rows }: { rows: Row[] }) {
  return (
    <Table className="min-w-[560px] table-fixed">
      <colgroup>
        {["36%", "14%", "15%", "19%", "16%"].map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead className="text-left">Incident</TableHead>
          <TableHead className="text-center">Shipment</TableHead>
          <TableHead className="text-center">Severity</TableHead>
          <TableHead className="text-center">Status</TableHead>
          <TableHead className="text-center">Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((i) => (
          <TableRow key={i.id}>
            <TableCell className="truncate">
              {i.onBoard ? (
                <Link to={`/incidents/${i.id}`} className="font-semibold text-foreground hover:underline">
                  {i.id} · {i.title}
                </Link>
              ) : (
                <b className="font-semibold">
                  {i.id} · {i.title}
                </b>
              )}
            </TableCell>
            <TableCell className="text-center">{i.shipmentId}</TableCell>
            <TableCell className="px-2 text-center">
              <SeverityPill severity={i.severity} />
            </TableCell>
            <TableCell className="px-2 text-center">
              <IncidentStatusPill status={i.status} />
            </TableCell>
            <TableCell className="truncate text-center">{personById(i.ownerId)?.name ?? "Unassigned"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
