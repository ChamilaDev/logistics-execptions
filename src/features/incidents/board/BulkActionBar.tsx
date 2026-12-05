import { ChevronDown, Download, UserCheck, X } from "lucide-react"

import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { incidentStatus, type IncidentStatus } from "@/lib/status"
import { statusOptions } from "./boardModel"

type BulkActionBarProps = {
  count: number
  onAssignToMe: () => void
  onSetStatus: (status: IncidentStatus) => void
  onExport: () => void
  onClear: () => void
}

/** Floats at the bottom of the panel while rows are selected. */
export function BulkActionBar({ count, onAssignToMe, onSetStatus, onExport, onClear }: BulkActionBarProps) {
  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className="sticky bottom-6 z-20 mx-auto flex w-fit max-w-full flex-wrap items-center gap-2 rounded-xl border bg-card px-3 py-2 shadow-overlay"
    >
      <span className="px-2 text-sm font-semibold" aria-live="polite">
        {count} selected
      </span>
      <span aria-hidden="true" className="h-5 w-px bg-border" />
      <Button variant="ghost" size="sm" onClick={onAssignToMe}>
        <UserCheck /> Assign to me
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm">
            Change status <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="center" side="top" className="w-52">
          {statusOptions.map((s) => (
            <DropdownMenuItem key={s} onSelect={() => onSetStatus(s)}>
              <StatusPill tone={incidentStatus[s].tone} label={incidentStatus[s].label} />
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <Button variant="ghost" size="sm" onClick={onExport}>
        <Download /> Export
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Clear selection" onClick={onClear}>
        <X />
      </Button>
    </div>
  )
}
