import { useId, useState } from "react"
import { Download, MoreHorizontal, Plus, Snowflake } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { KitRow, KitSection } from "./KitSection"

type Range = "today" | "7d" | "30d"
const ranges = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
] as const

export function ControlsSection() {
  const [range, setRange] = useState<Range>("today")
  const [assign, setAssign] = useState(true)
  const id = useId()

  return (
    <KitSection title="Chips, buttons and controls">
      <KitRow label="Chip">
        <Chip>Cold chain</Chip>
        <Chip variant="primary">Key account</Chip>
        <Chip>
          <Snowflake aria-hidden="true" /> Reefer
        </Chip>
        <Chip variant="primary">12</Chip>
      </KitRow>
      <KitRow label="Button">
        <Button onClick={() => toast.success("Incident logged", { description: "Demo only: nothing was sent." })}>
          <Plus /> New incident
        </Button>
        <Button variant="secondary">
          <Download /> Export
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">Close incident</Button>
        <Button variant="secondary" size="icon" aria-label="More actions">
          <MoreHorizontal />
        </Button>
        <Button disabled>Disabled</Button>
      </KitRow>
      <KitRow label="Button sizes">
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
      </KitRow>
      <KitRow label={`SegmentedControl (selected: ${range})`}>
        <SegmentedControl aria-label="Date range" options={ranges} value={range} onValueChange={setRange} />
      </KitRow>
      <KitRow label="Tabs">
        <Tabs defaultValue="timeline" className="w-full">
          <TabsList>
            <TabsTrigger value="timeline">
              Timeline <Badge variant="count">11</Badge>
            </TabsTrigger>
            <TabsTrigger value="playbooks">
              Playbooks <Badge variant="count">3</Badge>
            </TabsTrigger>
            <TabsTrigger value="updates">Account updates</TabsTrigger>
          </TabsList>
        </Tabs>
      </KitRow>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-ship`} className="text-sm font-medium">
            Shipment
          </label>
          <Input id={`${id}-ship`} placeholder="Search by shipment or container" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-fix`} className="text-sm font-medium">
            Fix applied
          </label>
          <Select defaultValue="reroute">
            <SelectTrigger id={`${id}-fix`} className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reroute">Re-routed via Antwerp</SelectItem>
              <SelectItem value="genset">Genset swapped</SelectItem>
              <SelectItem value="air">Moved to air</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${id}-what`} className="text-sm font-medium">
            What happened
          </label>
          <Textarea id={`${id}-what`} placeholder="Reefer lost shore power at 13:42…" />
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-5">
        <label className="flex items-center gap-2 text-sm">
          <Checkbox defaultChecked /> Visible to account
        </label>
        <label className="flex items-center gap-2 text-sm">
          <Switch checked={assign} onCheckedChange={setAssign} /> Assign to me
        </label>
      </div>
    </KitSection>
  )
}
