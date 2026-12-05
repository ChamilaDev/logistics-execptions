import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"

export function LedgerPage() {
  return (
    <Page title="Ledger">
      <PageHeader title="Ledger" subtitle="Every action, immutable and signed" />
      <ScreenPlaceholder reference="Ledger.dc.html" />
    </Page>
  )
}
