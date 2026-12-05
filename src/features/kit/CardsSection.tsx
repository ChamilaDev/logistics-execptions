import { Inbox } from "lucide-react"

import { EmptyState } from "@/components/common/EmptyState"
import { SectionCard } from "@/components/common/SectionCard"
import { StatCard } from "@/components/common/StatCard"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { eur, incidentTotals } from "@/data/mock-data"
import { KitSection } from "./KitSection"

export function CardsSection() {
  return (
    <KitSection title="Page header, cards and empty state">
      <div className="rounded-lg border border-dashed p-4">
        <PageHeader
          title="Incidents"
          count={incidentTotals.open}
          subtitle="Everything open across 14 hubs · updated 14:20"
          actions={
            <>
              <Button variant="secondary">Export</Button>
              <Button>New incident</Button>
            </>
          }
        />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <StatCard label="Open incidents" value={incidentTotals.open} hint={`+${incidentTotals.since0800} since 08:00`} hintTone="danger" />
        <StatCard label="Breach risk < 12 h" value={incidentTotals.breachRisk12h} valueTone="danger" hint={`${eur(incidentTotals.breachRiskValue)} exposed`} />
        <StatCard label="Resolved today" value={incidentTotals.resolvedToday} hint="−18% time to fix" hintTone="success" />
        <StatCard label="Needs owner" value={incidentTotals.needsOwner} hint="Oldest 8 m" />
      </div>
      <SectionCard
        title="Your queue"
        description="Assigned to you, by breach time"
        action={
          <Button variant="link" size="sm">
            View all
          </Button>
        }
      >
        <p className="text-muted-foreground">SectionCard body content.</p>
      </SectionCard>
      <EmptyState
        icon={Inbox}
        title="Nothing in your queue"
        description="New incidents assigned to you will show up here."
        action={<Button variant="secondary">Browse incidents</Button>}
      />
    </KitSection>
  )
}
