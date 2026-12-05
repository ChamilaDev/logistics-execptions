import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"

export function SettingsRulesPage() {
  return (
    <>
      <title>{"Settings · Detection rules — Driftwatch"}</title>
      <PageHeader title="Detection rules" subtitle="When Driftwatch opens an incident, and how severe it is" />
      <ScreenPlaceholder reference="SettingsRules.dc.html" />
    </>
  )
}
