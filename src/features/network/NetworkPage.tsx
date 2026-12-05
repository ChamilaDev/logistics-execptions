import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"
import { workspace } from "@/data/mock-data"

export function NetworkPage() {
  return (
    <Page title="Network">
      <PageHeader title="Network" subtitle={`${workspace.hubs} hubs · live lane status across Europe`} />
      <ScreenPlaceholder reference="Network.dc.html" />
    </Page>
  )
}
