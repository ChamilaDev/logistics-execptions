import { useMemo, useState } from "react"
import { Plus, Share2 } from "lucide-react"
import { toast } from "sonner"

import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { currentUserId, incidents, incidentTotals, personById, workspace, type Incident } from "@/data/mock-data"
import { ActivityFeed } from "./ActivityFeed"
import { BriefingCard } from "./BriefingCard"
import { CausesCard } from "./CausesCard"
import { HotList } from "./HotList"
import { HubHealthCard } from "./HubHealthCard"
import { PulseStats } from "./PulseStats"
import { QueueCard } from "./QueueCard"
import { useNewIncidentSheet } from "@/features/incidents/new/useNewIncidentSheet"

type Range = "today" | "7d" | "30d"
const ranges = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
] as const

// The approved design's hot list, in urgency order.
const HOT_LIST_IDS = ["INC-3112", "INC-3109", "INC-3104", "INC-3101", "INC-3098"]

export function PulsePage() {
  const [range, setRange] = useState<Range>("today")
  const { setOpen: setSheetOpen } = useNewIncidentSheet()
  const [takenIds, setTakenIds] = useState<ReadonlySet<string>>(() => new Set())
  const me = personById(currentUserId)
  const firstName = me?.name.split(" ")[0] ?? "there"

  // "Take it" is local only: the incident gets you as owner and moves to Working on it.
  const hotList = useMemo(
    () =>
      HOT_LIST_IDS.map((id) => incidents.find((i) => i.id === id))
        .filter((i): i is Incident => i !== undefined)
        .map((i) => (takenIds.has(i.id) ? { ...i, ownerId: currentUserId, status: "working" as const } : i)),
    [takenIds]
  )

  const takenUnowned = incidents.filter((i) => takenIds.has(i.id) && i.ownerId === null)
  const needsOwner = incidentTotals.needsOwner - takenUnowned.length
  const criticalWithoutOwner = incidents.filter(
    (i) => i.severity === "critical" && i.ownerId === null && !takenIds.has(i.id)
  ).length

  const take = (incident: Incident) => {
    setTakenIds((prev) => new Set(prev).add(incident.id))
    toast.success(`You own ${incident.id}`, {
      description: `${incident.title} · breach in ${incident.breachIn ?? "—"}`,
      action: {
        label: "Undo",
        onClick: () =>
          setTakenIds((prev) => {
            const next = new Set(prev)
            next.delete(incident.id)
            return next
          }),
      },
    })
  }

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast.success("Link copied")
    } catch {
      toast("Copy this link to share", { description: window.location.href })
    }
  }

  return (
    <Page title="Pulse">
      <PageHeader
        className="items-end"
        title={`Good afternoon, ${firstName}`}
        subtitle={`Thursday 3 December · 14:20 CET · ${workspace.shipmentsMoving.toLocaleString("en-GB")} shipments moving through ${workspace.hubs} hubs`}
        actions={
          <>
            <SegmentedControl aria-label="Time range" options={ranges} value={range} onValueChange={setRange} />
            <Button variant="secondary" onClick={share}>
              <Share2 /> Share
            </Button>
            <Button onClick={() => setSheetOpen(true)}>
              <Plus /> New incident
            </Button>
          </>
        }
      />

      <BriefingCard />
      <PulseStats needsOwner={needsOwner} criticalWithoutOwner={criticalWithoutOwner} />

      <div className="flex flex-wrap items-start gap-6">
        <HotList rows={hotList} onTake={take} />
        <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          <HubHealthCard />
          <QueueCard />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <CausesCard />
        <ActivityFeed />
      </div>
    </Page>
  )
}
