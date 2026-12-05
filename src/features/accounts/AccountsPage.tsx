import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { Page } from "@/components/layout/Page"
import { accounts } from "@/data/mock-data"

export function AccountsPage() {
  return (
    <Page title="Accounts">
      <PageHeader title="Accounts" count={accounts.length} subtitle="Customer health, exposure and open incidents" />
      <ScreenPlaceholder reference="Accounts.dc.html" />
    </Page>
  )
}
