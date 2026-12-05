import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"

export function SettingsConnectionsPage() {
  return (
    <>
      <title>{"Settings · Connections — Driftwatch"}</title>
      <PageHeader title="Connections" subtitle="Systems and data feeds" />
      <ScreenPlaceholder reference="SettingsConnections.dc.html" />
    </>
  )
}
