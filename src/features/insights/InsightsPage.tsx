import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"

export function InsightsPage() {
  return (
    <Page title="Insights">
      <PageHeader title="Insights" subtitle="Last 30 days · 3 Nov – 2 Dec 2026" actions={<Button variant="secondary" onClick={() => toast("Export started", { description: "Demo only: no file is created." })}>Export CSV</Button>} />
      <ScreenPlaceholder reference="Insights.dc.html" />
    </Page>
  )
}
