import { Link } from "react-router-dom"
import { Plus, Share2 } from "lucide-react"
import { toast } from "sonner"

import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { currentUserId, personById } from "@/data/mock-data"

export function PulsePage() {
  const firstName = personById(currentUserId)?.name.split(" ")[0] ?? "there"
  return (
    <Page title="Pulse">
      <PageHeader
        title={`Good afternoon, ${firstName}`}
        subtitle="Thursday 3 December 2026 · 14:20 CET"
        actions={
          <>
            <Button variant="secondary" onClick={() => toast("Link copied", { description: "Demo only: nothing was shared." })}>
              <Share2 /> Share
            </Button>
            <Button asChild>
              <Link to="/incidents?new=1">
                <Plus /> New incident
              </Link>
            </Button>
          </>
        }
      />
      <ScreenPlaceholder reference="Main.dc.html" />
    </Page>
  )
}
