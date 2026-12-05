import { useSearchParams } from "react-router-dom"
import { Download, Plus } from "lucide-react"
import { toast } from "sonner"

import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { savedViews } from "@/components/layout/navigation"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { incidentTotals } from "@/data/mock-data"
import { NewIncidentSheet } from "./NewIncidentSheet"

export function IncidentsPage() {
  const [params, setParams] = useSearchParams()
  const view = savedViews.find((v) => v.view === params.get("view"))
  const sheetOpen = params.get("new") === "1"

  const setSheetOpen = (open: boolean) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (open) next.set("new", "1")
        else next.delete("new")
        return next
      },
      { replace: !open }
    )

  return (
    <Page title="Incidents">
      <PageHeader
        title={view ? `Incidents · ${view.label}` : "Incidents"}
        count={view ? view.count : incidentTotals.open}
        subtitle={view ? "Saved view" : "Everything open across 14 hubs"}
        actions={
          <>
            <Button variant="secondary" onClick={() => toast("Export started", { description: "Demo only: no file is created." })}>
              <Download /> Export
            </Button>
            <Button onClick={() => setSheetOpen(true)}>
              <Plus /> New incident
            </Button>
          </>
        }
      />
      <ScreenPlaceholder reference="Incidents.dc.html" />
      <NewIncidentSheet open={sheetOpen} onOpenChange={setSheetOpen} />
    </Page>
  )
}
