import { Link, Outlet, useParams } from "react-router-dom"
import { ChevronRight, SearchX } from "lucide-react"

import { Chip } from "@/components/common/Chip"
import { EmptyState } from "@/components/common/EmptyState"
import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { RouteTabs } from "@/components/common/RouteTabs"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { accountById, incidents } from "@/data/mock-data"

/** Shared IncidentHeader placeholder + route tabs for /incidents/:id/* */
export function IncidentLayout() {
  const { id } = useParams()
  const incident = incidents.find((i) => i.id === id)

  if (!incident) {
    return (
      <Page title="Incident not found">
        <PageHeader title="Incident not found" />
        <EmptyState
          icon={SearchX}
          title={`No incident called ${id ?? ""}`}
          description="It may have been merged or the link is wrong."
          action={
            <Button asChild variant="secondary">
              <Link to="/incidents">Back to incidents</Link>
            </Button>
          }
        />
      </Page>
    )
  }

  const base = `/incidents/${incident.id}`
  return (
    <Page title={`${incident.id} · ${incident.title}`}>
      <div className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
          <Link to="/incidents" className="hover:text-foreground hover:underline">
            Incidents
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="font-mono">
            {incident.id}
          </span>
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <SeverityPill severity={incident.severity} />
          <IncidentStatusPill status={incident.status} />
          <Chip>{incident.cause}</Chip>
        </div>
        <PageHeader
          title={incident.title}
          subtitle={`${incident.id} · ${accountById(incident.accountId).name} · ${incident.location} · updated ${incident.updated}`}
        />
      </div>
      <RouteTabs
        aria-label="Incident sections"
        tabs={[
          { to: base, label: "Timeline", count: 11, end: true },
          { to: `${base}/playbooks`, label: "Playbooks", count: 3 },
          { to: `${base}/updates`, label: "Account updates" },
          { to: `${base}/close`, label: "Close-out" },
        ]}
      />
      <Outlet />
    </Page>
  )
}
