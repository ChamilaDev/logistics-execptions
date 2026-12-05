import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"

export function SettingsAlertsPage() {
  return (
    <>
      <title>{"Settings · Alerts — Driftwatch"}</title>
      <PageHeader title="Alerts" subtitle="Who hears about what, and where" />
      <ScreenPlaceholder reference="SettingsAlerts.dc.html" />
    </>
  )
}
