import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"
import { decisions } from "@/data/mock-data"

export function DecisionsPage() {
  return (
    <Page title="Decisions">
      <PageHeader title="Decisions" count={decisions.filter((d) => d.stage !== "done").length} subtitle="Playbooks to choose, approve and run" />
      <ScreenPlaceholder reference="Decisions.dc.html" />
    </Page>
  )
}
