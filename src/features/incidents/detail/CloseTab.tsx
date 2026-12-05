import { useId, useState } from "react"
import { Check } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { currentUserId, eur, incidentDetail, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import { DetailList } from "./DetailList"
import { useIncident } from "./incidentContext"

const causes = ["Terminal power fault", "Reefer unit failure", "Weather", "Handling error", "Other…"] as const
type Cause = (typeof causes)[number]

const fixes = incidentDetail.playbooks.map((p) => ({
  value: p.key,
  label: `Playbook ${p.key} · ${p.key === "A" ? "mobile genset, road as planned" : p.title.charAt(0).toLowerCase() + p.title.slice(1)}`,
}))

const outcomes = [
  { value: "on_time", label: "On time", hint: "Delivered within the commitment", summary: "On time (1 h 10 m early)", tone: "text-success-text" },
  { value: "late_ok", label: "Late, no penalty", hint: "Account accepted the delay", summary: "Late, no penalty", tone: "" },
  { value: "late_penalty", label: "Late, with penalty", hint: "Credit note or fee applies", summary: "Late, with penalty", tone: "text-danger-text" },
  { value: "lost", label: "Goods lost", hint: "Rejected, damaged or spoiled", summary: "Goods lost", tone: "text-danger-text" },
] as const
type Outcome = (typeof outcomes)[number]["value"]

const defaultLessons =
  "Ask ECT Delta for a backup feeder on block K7 during storm weeks. Keep a genset on standby at Maasvlakte when pharma reefers are on plugs longer than 12 h."

/** "€1,180" / "1180" / "1.180,50" → 1180 (whole euros), or null. */
function parseCost(value: string): number | null {
  const digits = value.replace(/[^\d.,]/g, "").replace(/[.,](\d{2})$/, "").replace(/[.,]/g, "")
  return digits ? Number(digits) : null
}

export function CloseTab() {
  const { incident, ownerId } = useIncident()
  const id = useId()
  const [cause, setCause] = useState<Cause>("Terminal power fault")
  const [otherCause, setOtherCause] = useState("")
  const [fix, setFix] = useState("A")
  const [cost, setCost] = useState("€1,180")
  const [outcome, setOutcome] = useState<Outcome>("on_time")
  const [lessons, setLessons] = useState(defaultLessons)
  const [followUp, setFollowUp] = useState(true)
  const [closed, setClosed] = useState(false)

  const costValue = parseCost(cost)
  const costInvalid = cost.trim() !== "" && costValue === null
  const fixLabel = fixes.find((f) => f.value === fix)?.label.replace(/^Playbook \w · /, "") ?? ""
  const outcomeInfo = outcomes.find((o) => o.value === outcome) ?? outcomes[0]
  const causeLabel = cause === "Other…" ? otherCause.trim() || "Other (not described yet)" : cause
  const owner = personById(ownerId ?? currentUserId)

  const close = () => {
    if (cause === "Other…" && !otherCause.trim()) {
      toast.error("Describe the root cause first")
      return
    }
    if (costInvalid) {
      toast.error("Enter the extra cost as a number, for example €1,180")
      return
    }
    setClosed(true)
    toast.success(`${incident.id} closed`, {
      description: `${causeLabel} · ${outcomeInfo.label}${followUp ? " · follow-up task for Jonas Berg" : ""}. QA release from Velora is still open.`,
      action: { label: "Reopen", onClick: () => setClosed(false) },
    })
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <section
        aria-labelledby={`${id}-title`}
        className="flex min-w-0 flex-[1_1_560px] flex-col gap-5 rounded-xl border bg-card p-5 shadow-card"
      >
        <div>
          <h2 id={`${id}-title`}>Close out {incident.id}</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            What you record here feeds Insights and the account’s monthly report. It can be reopened for 7 days.
          </p>
        </div>

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium">Root cause</legend>
          <div className="flex flex-wrap gap-2">
            {causes.map((c) => (
              <label
                key={c}
                className={cn(
                  "inline-flex h-8 cursor-pointer items-center rounded-full border px-3 text-xs font-medium transition-colors hover:bg-hover",
                  "has-checked:border-2 has-checked:border-primary has-checked:bg-primary-soft has-checked:px-[11px] has-checked:text-primary-text",
                  "has-focus-visible:ring-[3px] has-focus-visible:ring-ring/40",
                )}
              >
                <input
                  type="radio"
                  name={`${id}-cause`}
                  value={c}
                  checked={cause === c}
                  onChange={() => setCause(c)}
                  className="sr-only"
                />
                {c}
              </label>
            ))}
          </div>
          {cause === "Other…" ? (
            <div className="mt-2">
              <label htmlFor={`${id}-other`} className="sr-only">
                Describe the root cause
              </label>
              <Input
                id={`${id}-other`}
                autoFocus
                placeholder="Describe the root cause"
                value={otherCause}
                onChange={(e) => setOtherCause(e.target.value)}
              />
            </div>
          ) : null}
        </fieldset>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[3fr_2fr]">
          <div className="min-w-0">
            <label htmlFor={`${id}-fix`} className="mb-1.5 block text-sm font-medium">
              What fixed it
            </label>
            <Select value={fix} onValueChange={setFix}>
              <SelectTrigger id={`${id}-fix`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {fixes.map((f) => (
                  <SelectItem key={f.value} value={f.value}>
                    {f.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor={`${id}-cost`} className="mb-1.5 block text-sm font-medium">
              Actual extra cost
            </label>
            <Input
              id={`${id}-cost`}
              inputMode="decimal"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              aria-invalid={costInvalid || undefined}
              aria-describedby={costInvalid ? `${id}-cost-error` : undefined}
            />
            {costInvalid ? (
              <p id={`${id}-cost-error`} className="mt-1 text-[13px] text-danger-text">
                Use a number, for example €1,180.
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <p id={`${id}-outcome`} className="mb-1.5 text-sm font-medium">
            Outcome for the account
          </p>
          <RadioGroup
            aria-labelledby={`${id}-outcome`}
            value={outcome}
            onValueChange={(v) => setOutcome(v as Outcome)}
            className="grid grid-cols-2 gap-2.5 xl:grid-cols-4"
          >
            {outcomes.map((o) => (
              <label
                key={o.value}
                htmlFor={`${id}-${o.value}`}
                className={cn(
                  "flex cursor-pointer flex-col gap-1.5 rounded-xl border bg-card p-3 shadow-card transition-colors hover:bg-hover",
                  outcome === o.value && "border-2 border-primary bg-primary-soft p-[11px] hover:bg-primary-soft",
                )}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <RadioGroupItem id={`${id}-${o.value}`} value={o.value} />
                  {o.label}
                </span>
                <span className="text-[13px] text-muted-foreground">{o.hint}</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div>
          <label htmlFor={`${id}-learn`} className="mb-1.5 block text-sm font-medium">
            What should the team learn from this?
          </label>
          <Textarea id={`${id}-learn`} rows={3} value={lessons} onChange={(e) => setLessons(e.target.value)} />
        </div>

        <div className="flex items-center justify-between gap-3">
          <label htmlFor={`${id}-follow`}>Create a follow-up task for Jonas Berg</label>
          <Switch id={`${id}-follow`} checked={followUp} onCheckedChange={setFollowUp} />
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
          <Button variant="ghost" onClick={() => toast.success("Saved for later", { description: "Only you can see this draft." })}>
            Save for later
          </Button>
          <Button onClick={close} disabled={closed}>
            {closed ? (
              <>
                <Check aria-hidden="true" />
                Closed
              </>
            ) : (
              "Close incident"
            )}
          </Button>
        </div>
      </section>

      <aside aria-label="Close-out summary" className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
        <section aria-labelledby={`${id}-check`} className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
          <h3 id={`${id}-check`}>Before you close</h3>
          <ul className="mt-3 flex flex-col gap-2.5 text-sm">
            <ChecklistItem done>Velora Pharma updated at 14:52</ChecklistItem>
            <ChecklistItem done>Temperature log attached</ChecklistItem>
            <ChecklistItem>
              QA release from Velora <Chip className="ml-auto">Waiting</Chip>
            </ChecklistItem>
          </ul>
        </section>

        <section aria-labelledby={`${id}-summary`} className="rounded-xl bg-raised px-[18px] py-4" aria-live="polite">
          <p id={`${id}-summary`} className="text-[13px] font-semibold text-muted-foreground">
            Summary that will be saved
          </p>
          <DetailList
            className="mt-3"
            items={[
              { label: "Cause", value: causeLabel },
              { label: "Fix", value: fixLabel.charAt(0).toUpperCase() + fixLabel.slice(1) },
              { label: "Outcome", value: outcomeInfo.summary, valueClassName: cn("font-semibold", outcomeInfo.tone) },
              { label: "Cost", value: costValue === null ? "—" : eur(costValue) },
              { label: "Time to fix", value: "2 h 38 m" },
              { label: "Owner", value: owner?.name ?? "Unassigned" },
              ...(followUp ? [{ label: "Follow-up", value: "Task for Jonas Berg" }] : []),
            ]}
          />
        </section>
      </aside>
    </div>
  )
}

function ChecklistItem({ done = false, children }: { done?: boolean; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2.5">
      {done ? (
        <span className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-full bg-success-text text-card">
          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
        </span>
      ) : (
        <span aria-hidden="true" className="size-[22px] shrink-0 rounded-full border-2 border-vivid-orange bg-raised" />
      )}
      <span className="sr-only">{done ? "Done: " : "Pending: "}</span>
      {children}
    </li>
  )
}
