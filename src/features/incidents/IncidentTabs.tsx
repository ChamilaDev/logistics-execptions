import { Link } from "react-router-dom"
import { FileSearch } from "lucide-react"

import { EmptyState } from "@/components/common/EmptyState"
import { Button } from "@/components/ui/button"
import { incidentDetail } from "@/data/mock-data"
import { CloseTab } from "./detail/CloseTab"
import { isFeatured, useIncident } from "./detail/incidentContext"
import { PlaybooksTab } from "./detail/PlaybooksTab"
import { TimelineTab } from "./detail/TimelineTab"
import { UpdatesTab } from "./detail/UpdatesTab"

/** Mock data only has full detail for INC-3112; other incidents get a friendly empty state. */
function FeaturedOnly({ children }: { children: React.ReactNode }) {
  const { incident } = useIncident()
  if (isFeatured(incident)) return children
  return (
    <EmptyState
      icon={FileSearch}
      title="No detail recorded for this incident yet"
      description={`This demo has the full timeline, playbooks and close-out for ${incidentDetail.id} only.`}
      action={
        <Button asChild variant="secondary">
          <Link to={`/incidents/${incidentDetail.id}`}>Open {incidentDetail.id}</Link>
        </Button>
      }
    />
  )
}

export function IncidentTimelinePage() {
  return (
    <FeaturedOnly>
      <TimelineTab />
    </FeaturedOnly>
  )
}

export function IncidentPlaybooksPage() {
  return (
    <FeaturedOnly>
      <PlaybooksTab />
    </FeaturedOnly>
  )
}

export function IncidentUpdatesPage() {
  return (
    <FeaturedOnly>
      <UpdatesTab />
    </FeaturedOnly>
  )
}

export function IncidentClosePage() {
  return (
    <FeaturedOnly>
      <CloseTab />
    </FeaturedOnly>
  )
}
