import { useState } from "react"
import { Link, Outlet, useLocation, useParams } from "react-router-dom"
import { SearchX } from "lucide-react"

import { EmptyState } from "@/components/common/EmptyState"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { incidentDetail, incidents, type Incident } from "@/data/mock-data"
import { IncidentHeader } from "./detail/IncidentHeader"
import { tabFromPath, type IncidentOutletContext } from "./detail/incidentContext"

/** /incidents/:id/* — shared IncidentHeader and the four tab routes. */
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

  // Keyed so local state resets when moving between incidents.
  return <IncidentDetail key={incident.id} incident={incident} />
}

function IncidentDetail({ incident }: { incident: Incident }) {
  const { pathname } = useLocation()
  const tab = tabFromPath(pathname)
  const [ownerId, setOwnerId] = useState<string | null>(incident.ownerId)
  const [messagesSent, setMessagesSent] = useState(0)

  const context: IncidentOutletContext = {
    incident,
    ownerId,
    assign: setOwnerId,
    messagesSent,
    recordMessage: () => setMessagesSent((n) => n + 1),
  }
  const headline = incident.id === incidentDetail.id ? incidentDetail.headline : incident.title

  return (
    <Page title={`${incident.id} · ${headline}`}>
      <IncidentHeader tab={tab} {...context} />
      <Outlet context={context} />
    </Page>
  )
}
