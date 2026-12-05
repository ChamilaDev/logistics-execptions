import { Link } from "react-router-dom"
import { Compass } from "lucide-react"

import { EmptyState } from "@/components/common/EmptyState"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"

export function NotFoundPage() {
  return (
    <Page title="Page not found">
      <PageHeader title="Page not found" subtitle="That link does not go anywhere in Driftwatch." />
      <EmptyState
        icon={Compass}
        title="Nothing here"
        description="Use the sidebar or search (Ctrl K) to find what you need."
        action={
          <Button asChild>
            <Link to="/">Go to Pulse</Link>
          </Button>
        }
      />
    </Page>
  )
}
