import { useId, useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import { Package, Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { accountById, personById } from "@/data/mock-data"
import { severity as severityMap, toneClasses } from "@/lib/status"
import { cn } from "@/lib/utils"
import {
  disruptionTypes,
  emptyForm,
  findShipment,
  severities,
  suggestSeverity,
  validate,
  type FormErrors,
  type NewIncidentForm,
} from "./newIncidentModel"
import { useNewIncidentSheet } from "./useNewIncidentSheet"

// The demo always opens the featured incident after logging.
const LOGGED_INCIDENT_ID = "INC-3112"

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-xs font-medium text-danger-text">
      {message}
    </p>
  )
}

function NewIncidentFormBody({ onDone }: { onDone: () => void }) {
  const navigate = useNavigate()
  const id = useId()
  const [form, setForm] = useState<NewIncidentForm>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const set = <K extends keyof NewIncidentForm>(key: K, value: NewIncidentForm[K]) => setForm((f) => ({ ...f, [key]: value }))

  const shipment = findShipment(form.shipmentQuery)
  const account = shipment ? accountById(shipment.accountId) : null
  const manager = account ? personById(account.managerId) : null
  const suggestion = form.type && account ? suggestSeverity(form.type, account) : null
  const errors: FormErrors = submitted ? validate(form) : {}
  const err = (key: keyof FormErrors) => (errors[key] ? { "aria-invalid": true, "aria-describedby": `${id}-${key}-error` } : {})

  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      const first = document.querySelector<HTMLElement>(`[data-field="${Object.keys(found)[0]}"]`)
      first?.focus()
      return
    }
    toast.success("Incident logged", {
      description: `${shipment?.id} · ${form.type} · ${form.severity ? severityMap[form.severity].label : ""}${form.assignToMe ? " · assigned to you" : ""}`,
    })
    onDone()
    navigate(`/incidents/${LOGGED_INCIDENT_ID}`)
  }

  return (
    <form onSubmit={submit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
        {/* Shipment */}
        <div>
          <label htmlFor={`${id}-ship`} className="mb-1.5 block text-sm font-medium">
            Shipment
          </label>
          <Input
            id={`${id}-ship`}
            data-field="shipment"
            value={form.shipmentQuery}
            onChange={(e) => set("shipmentQuery", e.target.value)}
            placeholder="Shipment ID or container, e.g. HR-58302"
            autoComplete="off"
            {...err("shipment")}
          />
          <FieldError id={`${id}-shipment-error`} message={errors.shipment} />
          {shipment && account ? (
            <div className="mt-2 flex items-center gap-3 rounded-lg bg-raised p-3" aria-live="polite">
              <Package className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {shipment.id} · {account.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {shipment.lane} · {shipment.equipment} · {shipment.carrier} · ETA {shipment.eta}
                </p>
              </div>
              {shipment.incidentId ? (
                <StatusPill tone="orange" label={`Open: ${shipment.incidentId}`} />
              ) : (
                <Chip variant="primary">No open incident</Chip>
              )}
            </div>
          ) : form.shipmentQuery.trim().length >= 3 ? (
            <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">
              No shipment matches “{form.shipmentQuery.trim()}”.
            </p>
          ) : null}
        </div>

        {/* Disruption type */}
        <div>
          <p id={`${id}-type-label`} className="mb-1.5 text-sm font-medium">
            What kind of disruption?
          </p>
          <div role="radiogroup" aria-labelledby={`${id}-type-label`} className="flex flex-wrap gap-2" {...err("type")}>
            {disruptionTypes.map((t, i) => {
              const checked = form.type === t
              return (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  data-field={i === 0 ? "type" : undefined}
                  onClick={() => set("type", t)}
                  className={cn(
                    "inline-flex h-8 cursor-pointer items-center rounded-full border px-3 text-xs font-medium transition-colors outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
                    checked && "border-2 border-primary bg-primary-soft px-[11px] text-primary-text hover:bg-primary-soft"
                  )}
                >
                  {t}
                </button>
              )
            })}
          </div>
          <FieldError id={`${id}-type-error`} message={errors.type} />
        </div>

        {/* Severity */}
        <div>
          <p id={`${id}-sev-label`} className="mb-1.5 text-sm font-medium">
            Severity
          </p>
          <div role="radiogroup" aria-labelledby={`${id}-sev-label`} className="grid grid-cols-4 gap-2" {...err("severity")}>
            {severities.map((s, i) => {
              const checked = form.severity === s
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  data-field={i === 0 ? "severity" : undefined}
                  onClick={() => set("severity", s)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-opacity outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                    toneClasses[severityMap[s].tone],
                    form.severity && !checked && "opacity-60 hover:opacity-100",
                    checked && "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                  )}
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                  {severityMap[s].label}
                </button>
              )
            })}
          </div>
          <FieldError id={`${id}-severity-error`} message={errors.severity} />
          {suggestion ? (
            <p className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-brand" aria-hidden="true" />
              Driftwatch suggests {severityMap[suggestion.severity].label}: {suggestion.reason}.
              {form.severity !== suggestion.severity ? (
                <Button type="button" variant="link" size="sm" className="h-auto text-xs" onClick={() => set("severity", suggestion.severity)}>
                  Use {severityMap[suggestion.severity].label}
                </Button>
              ) : null}
            </p>
          ) : null}
        </div>

        {/* ETA */}
        <div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={`${id}-eta`} className="mb-1.5 block text-sm font-medium">
                New ETA <span className="font-normal text-muted-foreground">· optional</span>
              </label>
              <Input id={`${id}-eta`} type="date" data-field="eta" value={form.etaDate} onChange={(e) => set("etaDate", e.target.value)} {...err("eta")} />
            </div>
            <div>
              <label htmlFor={`${id}-etat`} className="mb-1.5 block text-sm font-medium">
                Time (CET)
              </label>
              <Input id={`${id}-etat`} type="time" value={form.etaTime} onChange={(e) => set("etaTime", e.target.value)} />
            </div>
          </div>
          <FieldError id={`${id}-eta-error`} message={errors.eta} />
        </div>

        {/* What happened */}
        <div>
          <label htmlFor={`${id}-what`} className="mb-1.5 block text-sm font-medium">
            What happened?
          </label>
          <Textarea
            id={`${id}-what`}
            data-field="description"
            rows={4}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="e.g. Haulier reports the genset alarm went off near Venlo. Logger shows 9.4 °C for 25 minutes."
            {...err("description")}
          />
          <FieldError id={`${id}-description-error`} message={errors.description} />
        </div>

        {/* Switches */}
        <div className="flex flex-col gap-3">
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>Assign to me</span>
            <Switch checked={form.assignToMe} onCheckedChange={(v) => set("assignToMe", v)} />
          </label>
          <label className="flex cursor-pointer items-center justify-between gap-3">
            <span>Alert account manager{manager ? ` (${manager.name})` : ""}</span>
            <Switch checked={form.alertManager} onCheckedChange={(v) => set("alertManager", v)} />
          </label>
        </div>
      </div>

      <SheetFooter>
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit">Log incident</Button>
      </SheetFooter>
    </form>
  )
}

/** Right-side sheet, 560px. Opens from any "New incident" button and at ?new=1. */
export function NewIncidentSheet() {
  const { open, setOpen } = useNewIncidentSheet()
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-[560px]">
        <SheetHeader className="border-b px-6 py-5 pr-14">
          <SheetTitle>Log a new incident</SheetTitle>
          <SheetDescription className="text-xs">
            For disruptions Driftwatch hasn’t picked up yet. The owner and account manager get an alert straight away.
          </SheetDescription>
        </SheetHeader>
        {/* Mounted only while open, so the form starts empty each time. */}
        <NewIncidentFormBody onDone={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  )
}
