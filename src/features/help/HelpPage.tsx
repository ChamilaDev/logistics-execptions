import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"

export function HelpPage() {
  return (
    <Page title="Help centre">
      <PageHeader title="Help centre" subtitle="Guides, system status and support" />
      <ScreenPlaceholder reference="Help.dc.html" />
    </Page>
  )
}
