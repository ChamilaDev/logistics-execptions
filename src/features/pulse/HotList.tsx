import { Link, useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { SeverityPill } from "@/components/common/SeverityPill"
import { GroupStripCell } from "@/components/common/GroupedTable"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accountById, incidentTotals, type Incident } from "@/data/mock-data"
import { toneStrip } from "@/lib/status"
import { cn } from "@/lib/utils"
import { StatusSplitBar } from "./StatusSplitBar"

type HotListProps = {
  rows: Incident[]
  onTake: (incident: Incident) => void
}

/** Top-5 urgent incidents with the status split above (reference/Main.dc.html). */
export function HotList({ rows, onTake }: HotListProps) {
  const navigate = useNavigate()

  return (
    <section aria-labelledby="hot-list-title" className="flex min-w-0 flex-[999_1_640px] flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="hot-list-title">Hot list</h2>
        <Link to="/incidents" className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text hover:underline">
          Open incidents board <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
      <StatusSplitBar split={incidentTotals.statusSplit} />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className={toneStrip.red}>Incident</TableHead>
            <TableHead>Account</TableHead>
            <TableHead className="text-center">Severity</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-center">Breach in</TableHead>
            <TableHead className="text-center">Owner</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((incident) => {
            const href = `/incidents/${incident.id}`
            return (
              <TableRow
                key={incident.id}
                onClick={() => navigate(href)}
                className="cursor-pointer"
              >
                <GroupStripCell tone="red" className="max-w-[220px]">
                  <Link
                    to={href}
                    onClick={(e) => e.stopPropagation()}
                    className="block outline-none focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/40 [&:hover_.title]:underline"
                  >
                    <span className="title block font-semibold">{incident.id}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {incident.title}, {incident.location}
                    </span>
                  </Link>
                </GroupStripCell>
                <TableCell className="min-w-[110px] whitespace-normal leading-5">{accountById(incident.accountId).name}</TableCell>
                <TableCell className="px-2 text-center">
                  <SeverityPill severity={incident.severity} />
                </TableCell>
                <TableCell className="px-2 text-center">
                  <IncidentStatusPill status={incident.status} />
                </TableCell>
                <TableCell
                  className={cn(
                    "text-center tabular-nums",
                    incident.severity === "critical" && "font-semibold text-danger-text"
                  )}
                >
                  {incident.breachIn ?? "—"}
                </TableCell>
                <TableCell className="text-center">
                  {incident.ownerId ? (
                    <div className="flex justify-center">
                      <PersonAvatar personId={incident.ownerId} />
                    </div>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-primary-text"
                      aria-label={`Take ${incident.id}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        onTake(incident)
                      }}
                    >
                      Take it
                    </Button>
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
