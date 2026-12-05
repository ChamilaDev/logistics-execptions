import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { PageHeader } from "@/components/layout/PageHeader"
import { people } from "@/data/mock-data"

export function SettingsTeamPage() {
  return (
    <>
      <title>{"Settings · Team — Driftwatch"}</title>
      <PageHeader title="Team" count={people.length} subtitle="People in this workspace" actions={<Button onClick={() => toast("Invites are not sent in the demo.")}>Invite people</Button>} />
      <ScreenPlaceholder reference="SettingsTeam.dc.html" />
    </>
  )
}
