import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"

export function SettingsGeneralPage() {
  return (
    <>
      <title>{"Settings · General — Driftwatch"}</title>
      <PageHeader title="General" subtitle="Workspace identity, region and desk hours" />
      <ScreenPlaceholder reference="SettingsWorkspace.dc.html" />
    </>
  )
}
