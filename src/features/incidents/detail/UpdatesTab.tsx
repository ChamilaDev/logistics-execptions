import { useId, useState } from "react"
import { Paperclip, Plus, X } from "lucide-react"
import { toast } from "sonner"

import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { accountById, accountContacts, incidentDetail, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import { useIncident } from "./incidentContext"

const channels = [
  { value: "email", label: "Email" },
  { value: "portal", label: "Customer portal" },
  { value: "whatsapp", label: "WhatsApp" },
] as const
type Channel = (typeof channels)[number]["value"]

const templates = ["Delay with recovery plan", "Temperature alarm, no delay", "Delivery confirmed"] as const
type Template = (typeof templates)[number]

const defaultMessage = `Dear Dr. Keller,

At 13:47 today a power fault at the ECT Delta terminal cut shore power to your container MSKU 771204-3. The cargo temperature rose to 8.6 °C for about 25 minutes while the unit ran on battery.

A mobile generator has been connected and the temperature is coming back into range. This used about 1 h 15 m of the 6-hour stability allowance. A full temperature log will follow with the delivery.

Delivery to Basel DC is still expected at 04:50 tomorrow, ahead of the 06:00 slot.

Kind regards,
Anika de Vries
Halden & Rowe Freight · Disruption Desk`

const rewrittenMessage = `Dear Dr. Keller,

A terminal power fault briefly took your container MSKU 771204-3 to 8.6 °C (about 25 minutes, on battery). A mobile generator is now connected and the temperature is falling back into the 2–8 °C range. About 1 h 15 m of the 6-hour allowance was used; the full log will come with the delivery.

Delivery to Basel DC remains on track for 04:50 tomorrow, before the 06:00 slot.

Kind regards,
Anika de Vries
Halden & Rowe Freight · Disruption Desk`

type Recipient = { name: string; note?: string; cc?: boolean }

/** "4 Dec 2026, 04:50 CET" → "4 Dec, 04:50" for the preview. */
function shortEstimate(value: string) {
  const m = value.match(/^(\d{1,2} \w{3})(?: \d{4})?,?\s*(\d{1,2}:\d{2})/)
  return m ? `${m[1]}, ${m[2]}` : value
}

/** First sentence-ish of the body as a single line, like an email client excerpt. */
function excerpt(body: string, max = 120) {
  const flat = body.replace(/\s+/g, " ").trim()
  if (flat.length <= max) return flat
  return `${flat.slice(0, flat.lastIndexOf(" ", max)).replace(/[,.;:]$/, "")}…`
}

export function UpdatesTab() {
  const { incident, messagesSent, recordMessage } = useIncident()
  const id = useId()
  const account = accountById(incident.accountId)
  const contacts = accountContacts[incident.accountId] ?? []
  const manager = personById(account.managerId)

  const [channel, setChannel] = useState<Channel>("email")
  const [recipients, setRecipients] = useState<Recipient[]>([
    { name: contacts[0]?.name ?? "Account contact" },
    ...(manager ? [{ name: manager.name, note: "account manager", cc: true }] : []),
  ])
  const [template, setTemplate] = useState<Template>(templates[0])
  const [estimate, setEstimate] = useState("4 Dec 2026, 04:50 CET")
  const [subject, setSubject] = useState("HR-58214 vaccines to Basel: temperature alarm handled, delivery on time")
  const [message, setMessage] = useState(defaultMessage)
  const [attachLog, setAttachLog] = useState(true)
  const [trackingLink, setTrackingLink] = useState(true)
  const [askConfirm, setAskConfirm] = useState(false)

  const addable = contacts.filter((c) => !recipients.some((r) => r.name === c.name))
  const sentAt = messagesSent > 0
  const greeting = message.split("\n").find((l) => l.trim())?.replace(/,$/, "") ?? ""

  const send = () => {
    if (recipients.length === 0 || !subject.trim() || !message.trim()) {
      toast.error("Add a recipient, subject and message first")
      return
    }
    recordMessage()
    toast.success(`Sent to ${account.name}`, {
      description: `${channels.find((c) => c.value === channel)?.label} · ${recipients.filter((r) => !r.cc).map((r) => r.name).join(", ")}`,
    })
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <section
        aria-labelledby={`${id}-title`}
        className="flex min-w-0 flex-[1_1_520px] flex-col gap-4 rounded-xl border bg-card p-5 shadow-card"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id={`${id}-title`}>Message {account.name}</h2>
          <SegmentedControl aria-label="Channel" options={channels} value={channel} onValueChange={setChannel} />
        </div>

        <div>
          <p id={`${id}-to`} className="mb-1.5 text-sm font-medium">
            To
          </p>
          <div
            role="list"
            aria-labelledby={`${id}-to`}
            className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-md border border-input bg-card px-2 py-1.5"
          >
            {recipients.map((r) => (
              <span
                role="listitem"
                key={r.name}
                className={cn(
                  "inline-flex h-6 items-center gap-1 rounded-full pr-1 pl-2.5 text-xs font-medium",
                  r.cc ? "bg-raised text-foreground" : "bg-primary-soft text-primary-text",
                )}
              >
                {r.cc ? "cc " : ""}
                {r.name}
                {r.note ? ` (${r.note})` : ""}
                <button
                  type="button"
                  aria-label={`Remove ${r.name}`}
                  onClick={() => setRecipients((list) => list.filter((x) => x.name !== r.name))}
                  className="inline-flex size-4 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <X className="size-3" aria-hidden="true" />
                </button>
              </span>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 px-1.5 font-normal text-muted-foreground" disabled={addable.length === 0}>
                  <Plus aria-hidden="true" />
                  Add people…
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72">
                <DropdownMenuLabel>{account.name} contacts</DropdownMenuLabel>
                {addable.map((c) => (
                  <DropdownMenuItem key={c.name} onSelect={() => setRecipients((list) => [...list, { name: c.name }])}>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate">{c.name}</span>
                      <span className="truncate text-xs text-muted-foreground">{c.title}</span>
                    </span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-tpl`} className="mb-1.5 block text-sm font-medium">
              Template
            </label>
            <Select value={template} onValueChange={(v) => setTemplate(v as Template)}>
              <SelectTrigger id={`${id}-tpl`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {templates.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor={`${id}-eta`} className="mb-1.5 block text-sm font-medium">
              New delivery estimate
            </label>
            <Input id={`${id}-eta`} value={estimate} onChange={(e) => setEstimate(e.target.value)} />
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-subj`} className="mb-1.5 block text-sm font-medium">
            Subject
          </label>
          <Input id={`${id}-subj`} value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor={`${id}-msg`} className="text-sm font-medium">
              Message
            </label>
            <Button
              variant="ghost"
              size="sm"
              className="h-7"
              onClick={() => {
                setMessage(rewrittenMessage)
                toast.success("Driftwatch rewrote the message", {
                  description: "Shorter, same facts.",
                  action: { label: "Undo", onClick: () => setMessage(defaultMessage) },
                })
              }}
            >
              <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
              Rewrite with Driftwatch
            </Button>
          </div>
          <Textarea
            id={`${id}-msg`}
            rows={11}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-describedby={`${id}-count`}
          />
          <p id={`${id}-count`} className="mt-1 text-right text-[13px] text-muted-foreground">
            {message.length.toLocaleString("en-GB")} characters
          </p>
        </div>

        <div className="flex flex-col gap-2.5 text-sm">
          <CheckRow id={`${id}-log`} checked={attachLog} onChange={setAttachLog} label="Attach the temperature log (PDF)" />
          <CheckRow id={`${id}-track`} checked={trackingLink} onChange={setTrackingLink} label="Include a live tracking link" />
          <CheckRow id={`${id}-confirm`} checked={askConfirm} onChange={setAskConfirm} label="Ask the account to confirm they received it" />
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t pt-4">
          <Button variant="ghost" onClick={() => toast.success("Draft saved")}>
            Save draft
          </Button>
          <Button variant="secondary" onClick={() => toast("Scheduling needs a send time", { description: "Demo only." })}>
            Schedule
          </Button>
          <Button onClick={send}>Send to {account.name}</Button>
        </div>
      </section>

      <aside aria-label="Message preview" className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
        <p className="text-[13px] font-semibold text-muted-foreground">Preview · how {account.name} will see it</p>
        <div className="overflow-hidden rounded-xl border bg-card shadow-card" aria-live="polite">
          <div className="flex items-center gap-2.5 bg-brand-navy px-5 py-4 text-white">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-white font-heading text-xs font-bold text-brand-navy">
              H&amp;R
            </span>
            <span className="font-heading text-sm font-semibold">Halden &amp; Rowe Freight</span>
          </div>
          <div className="flex flex-col gap-3 px-5 py-[18px]">
            {channel !== "whatsapp" ? <p className="font-semibold break-words">{subject || "No subject"}</p> : null}
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-raised px-3.5 py-3 text-[13px]">
              <PreviewFact label="Status" value="On time" valueClassName="font-semibold text-success-text" />
              <PreviewFact label="Delivery estimate" value={shortEstimate(estimate) || "—"} valueClassName="font-semibold" />
              <PreviewFact label="Temperature now" value="7.9 °C, falling" valueClassName="font-semibold" />
              <PreviewFact label="Container" value={incidentDetail.shipment[0][1]} valueClassName="font-mono text-xs leading-5" />
            </div>
            <p className="text-[13px] text-muted-foreground">{message.trim() ? excerpt(message) : "Your message will appear here."}</p>
            {attachLog || askConfirm ? (
              <ul className="flex flex-col gap-1 text-[13px] text-muted-foreground">
                {attachLog ? <li className="flex items-center gap-1.5">
                    <Paperclip className="size-3.5" aria-hidden="true" />
                    temperature-log-MSKU7712043.pdf
                  </li> : null}
                {askConfirm ? <li>Reply “received” to confirm, {greeting.replace(/^Dear /, "")}.</li> : null}
              </ul>
            ) : null}
            {trackingLink ? (
              <span className="inline-flex h-9 items-center self-start rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
                Track shipment
              </span>
            ) : null}
          </div>
        </div>

        <section aria-labelledby={`${id}-earlier`} className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
          <h3 id={`${id}-earlier`}>Earlier messages</h3>
          {sentAt ? (
            <p className="mt-1.5 text-[13px] text-muted-foreground">
              <b className="font-semibold text-foreground">{subject}</b> sent just now to{" "}
              {recipients.filter((r) => !r.cc).map((r) => r.name).join(", ")}. The 1-hour update commitment is met.
            </p>
          ) : (
            <p className="mt-1.5 text-[13px] text-muted-foreground">
              Nothing sent to {account.name} about this incident yet. Their contract asks for an update within 1 hour of a cold-chain alarm:{" "}
              <b className="font-semibold text-danger-text">32 minutes left</b>.
            </p>
          )}
        </section>
      </aside>
    </div>
  )
}

function CheckRow({ id, checked, onChange, label }: { id: string; checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={(v) => onChange(v === true)} />
      <label htmlFor={id}>{label}</label>
    </div>
  )
}

function PreviewFact({ label, value, valueClassName }: { label: string; value: string; valueClassName?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-muted-foreground">{label}</p>
      <p className={cn("truncate", valueClassName)}>{value}</p>
    </div>
  )
}
