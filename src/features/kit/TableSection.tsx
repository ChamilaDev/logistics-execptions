import { useId, useState } from "react"

import { GroupStripCell, GroupTitle } from "@/components/common/GroupedTable"
import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { StackedBar } from "@/components/common/ProgressBar"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accountById, eur, incidents, type Incident } from "@/data/mock-data"
import type { Tone } from "@/lib/status"
import { KitSection } from "./KitSection"

function IncidentGroup({ tone, title, rows }: { tone: Tone; title: string; rows: Incident[] }) {
  const total = rows.reduce((sum, r) => sum + r.exposure, 0)
  return (
    <div>
      <GroupTitle tone={tone} title={title} meta={`${rows.length} incidents`} />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10">
              <Checkbox aria-label={`Select all in ${title}`} />
            </TableHead>
            <TableHead>Incident</TableHead>
            <TableHead>Account</TableHead>
            <TableHead className="text-center">Severity</TableHead>
            <TableHead className="text-center">Status</TableHead>
            <TableHead className="text-center">Owner</TableHead>
            <TableHead className="text-right">Exposure</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <GroupStripCell tone={tone}>
                <Checkbox aria-label={`Select ${r.id}`} />
              </GroupStripCell>
              <TableCell>
                <p className="font-medium">{r.title}</p>
                <p className="font-mono text-xs text-muted-foreground">{r.shipmentId}</p>
              </TableCell>
              <TableCell>{accountById(r.accountId).name}</TableCell>
              <TableCell className="text-center">
                <SeverityPill severity={r.severity} />
              </TableCell>
              <TableCell className="text-center">
                <IncidentStatusPill status={r.status} />
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <PersonAvatar personId={r.ownerId} />
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums">{eur(r.exposure)}</TableCell>
            </TableRow>
          ))}
          <TableRow className="hover:bg-transparent">
            <GroupStripCell tone={tone} />
            <TableCell colSpan={4}>
              <StackedBar
                aria-label="Status mix"
                className="max-w-56"
                segments={[
                  { tone: "grey", label: "Needs owner", value: rows.filter((r) => r.status === "needs_owner").length },
                  { tone: "orange", label: "Working on it", value: rows.filter((r) => r.status === "working").length },
                  { tone: "red", label: "Blocked", value: rows.filter((r) => r.status === "blocked").length },
                  { tone: "purple", label: "Awaiting approval", value: rows.filter((r) => r.status === "awaiting_approval").length },
                  { tone: "blue", label: "Recovering", value: rows.filter((r) => r.status === "recovering").length },
                ]}
              />
            </TableCell>
            <TableCell />
            <TableCell className="text-right font-semibold tabular-nums">{eur(total)}</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}

export function TableSection({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const resolvedId = useId()
  const critical = incidents.filter((i) => i.severity === "critical")
  const high = incidents.filter((i) => i.severity === "high").slice(0, 3)
  const resolved = incidents.filter((i) => i.status === "resolved")

  return (
    <KitSection className={className} title="Grouped table" note="GroupTitle + GroupStripCell + StackedBar summary row">
      <IncidentGroup tone="red" title="Critical — act now" rows={critical} />
      <IncidentGroup tone="orange" title="High" rows={high} />
      <div>
        <GroupTitle
          tone="green"
          title="Resolved today"
          meta={`${resolved.length} incident`}
          collapsible={{ open, onOpenChange: setOpen, controls: resolvedId }}
        />
        <div id={resolvedId} hidden={!open} className="rounded-lg border p-3 text-muted-foreground">
          {resolved.map((r) => r.title).join(", ")}
        </div>
      </div>
    </KitSection>
  )
}
