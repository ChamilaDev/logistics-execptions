import { useMemo, useState } from "react"
import { Box, Thermometer, UserRound, Zap, type LucideIcon } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { TimelineIcon } from "@/components/common/TimelineIcon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { accountById, accountContacts, currentUserId, incidentDetail, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import type { Tone } from "@/lib/status"
import { DetailList } from "./DetailList"
import { TemperatureChart } from "./TemperatureChart"
import { useIncident } from "./incidentContext"

type EventKind = "driftwatch" | "sensor" | "terminal" | "carrier" | "person"
type TimelineEvent = { day: string; time: string; kind: EventKind; tone: Tone; title: string; tag: string; text: string; personId?: string }
type Filter = "all" | "people" | "carrier" | "sensors" | "driftwatch"

const kindIcon: Record<Exclude<EventKind, "driftwatch" | "person">, LucideIcon> = {
  sensor: Thermometer,
  terminal: Zap,
  carrier: Box,
}

// Counts cover the full history (11 events), most of which sit behind "Show earlier events".
const filters: { value: Filter; label: string; count: number }[] = [
  { value: "all", label: "All", count: 11 },
  { value: "people", label: "People", count: 3 },
  { value: "carrier", label: "Carrier", count: 4 },
  { value: "sensors", label: "Sensors", count: 3 },
  { value: "driftwatch", label: "Driftwatch", count: 1 },
]

const filterMatch: Record<Filter, (e: TimelineEvent) => boolean> = {
  all: () => true,
  people: (e) => e.kind === "person",
  carrier: (e) => e.kind === "carrier" || e.kind === "terminal",
  sensors: (e) => e.kind === "sensor",
  driftwatch: (e) => e.kind === "driftwatch",
}

const visibilityOptions = [
  { value: "team", label: "Team only" },
  { value: "account", label: "Visible to account" },
] as const

export function TimelineTab() {
  const { incident, ownerId, assign } = useIncident()
  const [posted, setPosted] = useState<TimelineEvent[]>([])
  const [draft, setDraft] = useState("")
  const [visibility, setVisibility] = useState<(typeof visibilityOptions)[number]["value"]>("team")
  const [filter, setFilter] = useState<Filter>("all")

  const events = useMemo(
    () => [...posted, ...(incidentDetail.timeline as TimelineEvent[])].filter(filterMatch[filter]),
    [posted, filter],
  )
  const days = useMemo(() => {
    const groups = new Map<string, TimelineEvent[]>()
    for (const e of events) groups.set(e.day, [...(groups.get(e.day) ?? []), e])
    return [...groups]
  }, [events])

  const assignTo = (personId: string) => {
    assign(personId)
    const name = personId === currentUserId ? "You" : (personById(personId)?.name ?? "Someone")
    toast.success(`${name} ${personId === currentUserId ? "own" : "owns"} ${incident.id}`, {
      description: "Status changed to Working on it.",
      action: { label: "Undo", onClick: () => assign(null) },
    })
  }

  const post = () => {
    const text = draft.trim()
    if (!text) return
    const now = new Date()
    setPosted((list) => [
      {
        day: incidentDetail.timeline[0].day,
        time: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
        kind: "person",
        tone: "blue",
        title: `${personById(currentUserId)?.name ?? "You"} posted an update`,
        tag: visibility === "team" ? "Team only" : "Visible to account",
        text,
        personId: currentUserId,
      },
      ...list,
    ])
    setDraft("")
    setFilter("all")
    toast.success("Update posted", {
      description: visibility === "account" ? "Velora Pharma can see it in their portal." : "Only your team can see it.",
    })
  }

  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-4">
        {ownerId === null ? <NoOwnerBanner onAssign={assignTo} /> : null}

        <section aria-label="Update composer" className="rounded-xl border bg-card p-3 shadow-card">
          <label htmlFor="incident-update" className="sr-only">
            Add an update
          </label>
          <Textarea
            id="incident-update"
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="What changed, who you spoke to, what happens next…"
            className="min-h-14 resize-none border-0 bg-transparent px-1 py-1 shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <SegmentedControl
              aria-label="Who can see this update"
              options={visibilityOptions}
              value={visibility}
              onValueChange={setVisibility}
            />
            <Button onClick={post} disabled={!draft.trim()}>
              Post update
            </Button>
          </div>
        </section>

        <div role="group" aria-label="Filter timeline" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const count = f.count + (f.value === "all" || f.value === "people" ? posted.length : 0)
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none",
                  filter === f.value ? "bg-primary-soft text-primary-text" : "bg-raised text-foreground hover:bg-hover",
                )}
              >
                {f.label} · {count}
              </button>
            )
          })}
        </div>

        <section aria-label="Timeline" className="flex flex-col">
          {days.length === 0 ? (
            <p className="py-6 text-[13px] text-muted-foreground">No events of this kind in the last 24 hours. Show earlier events to see more.</p>
          ) : (
            days.map(([day, list], i) => (
              <div key={day}>
                <h3 className={cn("mb-2.5 font-sans text-[13px] font-semibold text-muted-foreground", i > 0 && "mt-5")}>{day}</h3>
                <ol>
                  {list.map((e) => (
                    <TimelineRow key={`${e.time}-${e.title}`} event={e} />
                  ))}
                </ol>
              </div>
            ))
          )}
          <Button
            variant="ghost"
            className="mt-2 self-start text-primary-text"
            onClick={() => toast("Earlier events are not in this demo")}
          >
            Show 6 earlier events
          </Button>
        </section>
      </div>

      <aside aria-label="Incident context" className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <TemperatureCard />
        <ShipmentCard />
        <AccountCard accountId={incident.accountId} />
      </aside>
    </div>
  )
}

function NoOwnerBanner({ onAssign }: { onAssign: (personId: string) => void }) {
  return (
    <section
      aria-labelledby="no-owner-title"
      className="flex flex-wrap items-center gap-4 rounded-xl border border-status-red bg-status-red-bg px-5 py-4"
    >
      <div className="flex-[1_1_320px]">
        <h3 id="no-owner-title">This critical incident has no owner</h3>
        <p className="mt-0.5 text-[13px]">Critical incidents should have an owner within 15 minutes. It has been 8 minutes.</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[13px] text-muted-foreground">Suggested:</span>
        {incidentDetail.suggestedOwners.map(({ personId, reason }) => (
          <Button key={personId} variant="secondary" className="bg-panel pl-2" onClick={() => onAssign(personId)}>
            <PersonAvatar personId={personId} size="sm" tooltip={false} />
            {personById(personId)?.name.split(" ")[0]} · {reason}
          </Button>
        ))}
        <Button onClick={() => onAssign(currentUserId)}>Take it myself</Button>
      </div>
    </section>
  )
}

function TimelineRow({ event }: { event: TimelineEvent }) {
  return (
    <li className="grid grid-cols-[36px_1fr_60px] gap-3 border-b py-3">
      <EventIcon event={event} />
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <b className="font-semibold">{event.title}</b>
          {event.kind === "driftwatch" ? (
            <Badge variant="brand" className="h-5">
              {event.tag}
            </Badge>
          ) : (
            <Chip className="h-5">{event.tag}</Chip>
          )}
        </p>
        <p className="mt-0.5 text-[13px] text-muted-foreground">{event.text}</p>
      </div>
      <time className="text-right text-[13px] text-muted-foreground">{event.time}</time>
    </li>
  )
}

function EventIcon({ event }: { event: TimelineEvent }) {
  if (event.kind === "driftwatch") {
    return (
      <span
        role="img"
        aria-label="Driftwatch"
        className="inline-flex size-8 items-center justify-center rounded-full bg-brand-soft font-heading text-[11px] font-semibold text-brand"
      >
        DW
      </span>
    )
  }
  if (event.kind === "person") {
    return event.personId ? <PersonAvatar personId={event.personId} size="lg" /> : <TimelineIcon icon={UserRound} tone="blue" />
  }
  return <TimelineIcon icon={kindIcon[event.kind]} tone={event.tone} label={event.tag} />
}

function TemperatureCard() {
  const { now, allowanceLeft } = incidentDetail.temperature
  return (
    <section aria-labelledby="temp-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <h3 id="temp-title">Cargo temperature</h3>
        <Chip className="bg-status-red-bg text-danger-text">{now} °C now</Chip>
      </div>
      <div className="mt-3">
        <TemperatureChart />
      </div>
      <p className="mt-2 text-[13px] text-muted-foreground">
        Product stays usable up to 6 hours above 8 °C (Velora stability rule). Time left:{" "}
        <b className="font-semibold text-foreground">{allowanceLeft}</b>
      </p>
    </section>
  )
}

function ShipmentCard() {
  return (
    <section aria-labelledby="shipment-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
      <h3 id="shipment-title">Shipment</h3>
      <DetailList
        className="mt-2.5"
        align="right"
        items={incidentDetail.shipment.map(([label, value]) => ({
          label,
          value,
          mono: label === "Container" || label === "References",
        }))}
      />
    </section>
  )
}

function AccountCard({ accountId }: { accountId: string }) {
  const account = accountById(accountId)
  const contact = accountContacts[accountId]?.[0]
  const manager = personById(account.managerId)
  return (
    <section aria-labelledby="account-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <h3 id="account-title">Account</h3>
        <Badge variant="brand">{account.tier}</Badge>
      </div>
      <p className="mt-2 font-semibold">{account.name}</p>
      {contact ? (
        <p className="text-[13px] text-muted-foreground">
          Contact: {contact.name}, {contact.title.replace(/ Lead$/, "")}
        </p>
      ) : null}
      {manager ? <p className="text-[13px] text-muted-foreground">Account manager: {manager.name}</p> : null}
      <Separator className="my-3" />
      <p className="text-[13px]">
        <b className="font-semibold">{account.openIncidents - 1}</b> other open incidents · on time last 30 days{" "}
        <b className="font-semibold">{account.onTime30d}%</b>
      </p>
    </section>
  )
}
