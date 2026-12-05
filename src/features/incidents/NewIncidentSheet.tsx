import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

type NewIncidentSheetProps = { open: boolean; onOpenChange: (open: boolean) => void }

/** Right-side sheet, 560px (route: /incidents?new=1). */
export function NewIncidentSheet({ open, onOpenChange }: NewIncidentSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-[560px]">
        <SheetHeader>
          <SheetTitle>New incident</SheetTitle>
          <SheetDescription>Log a disruption against a shipment.</SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto px-6">
          <ScreenPlaceholder reference="IncidentsNew.dc.html" />
        </div>
        <SheetFooter>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled>Log incident</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
