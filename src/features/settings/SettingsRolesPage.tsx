import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"

export function SettingsRolesPage() {
  return (
    <>
      <title>{"Settings · Roles & access — Driftwatch"}</title>
      <PageHeader title="Roles & access" subtitle="What each role can see and do" />
      <ScreenPlaceholder reference="SettingsRoles.dc.html" />
    </>
  )
}
