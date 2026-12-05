import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"
import { workspace } from "@/data/mock-data"

export function ShipmentsPage() {
  return (
    <Page title="Shipments">
      <PageHeader title="Shipments" count={workspace.shipmentsMoving.toLocaleString("en-GB")} subtitle="Every load in motion, grouped by mode" actions={<Button variant="secondary" onClick={() => toast("Export started", { description: "Demo only: no file is created." })}>Export</Button>} />
      <ScreenPlaceholder reference="Shipments.dc.html" />
    </Page>
  )
}
