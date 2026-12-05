import { useState } from "react"
import { Link } from "react-router-dom"
import { ChartLine, FileText, Inbox, PackageSearch, Plus, UsersRound } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { ProgressBar } from "@/components/common/ProgressBar"
import { SectionCard } from "@/components/common/SectionCard"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { StatusPill } from "@/components/common/StatusPill"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  accountCommitments,
  accountContacts,
  accountDetail,
  accountMessages,
  accountOnTimeWeekly,
  personById,
  shipments,
} from "@/data/mock-data"
import { cn } from "@/lib/utils"
import { ShipmentGroupTable } from "@/features/shipments/ShipmentGroupTable"
import { modes } from "@/features/shipments/shipmentsModel"
import { AccountIncidentsTable } from "./AccountIncidentsTable"
import { accountIncidents, useAccount } from "./accountContext"
import { OnTimeChart } from "./OnTimeChart"

const NO_DETAIL = "This demo only has detail data for Velora Pharma."

function NoDetail({ icon, title }: { icon: typeof Inbox; title: string }) {
  return <EmptyState icon={icon} title={title} description={NO_DETAIL} className="py-8" />
}

// ---------- Overview ----------

export function AccountOverviewPage() {
  const { account } = useAccount()
  const weekly = accountOnTimeWeekly[account.id]
  const commitments = accountCommitments[account.id]
  const causes = accountDetail[account.id]?.causes90d
  const open = accountIncidents(account.id)

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <SectionCard
        title="On-time delivery by week"
        action={<span className="text-[13px] text-muted-foreground">target 98%</span>}
        className="lg:col-span-2"
      >
        {weekly ? <OnTimeChart data={weekly} target={98} /> : <NoDetail icon={ChartLine} title="No weekly history yet" />}
      </SectionCard>

      <SectionCard title="Contract commitments">
        {commitments ? <CommitmentList items={commitments} /> : <NoDetail icon={FileText} title="No contract on file" />}
      </SectionCard>

      <SectionCard title="Incidents by cause · 90 days">
        {causes ? (
          <ul className="flex flex-col gap-2.5 text-[13px]">
            {causes.map((c) => (
              <li key={c.cause}>
                <div className="flex justify-between gap-2">
                  <span>{c.cause}</span>
                  <b className="font-semibold tabular-nums">{c.count}</b>
                </div>
                <ProgressBar
                  className="mt-1"
                  value={(c.count / causes[0].count) * 100}
                  tone="blue"
                  aria-label={`${c.cause}: ${c.count} incidents`}
                />
              </li>
            ))}
          </ul>
        ) : (
          <NoDetail icon={ChartLine} title="No cause history yet" />
        )}
      </SectionCard>

      <SectionCard
        title="Open incidents"
        className="lg:col-span-2"
        action={
          <Link to="/incidents" className="text-[13px] font-semibold text-primary-text hover:underline">
            View all
          </Link>
        }
      >
        {open.length ? (
          <AccountIncidentsTable rows={open} />
        ) : (
          <EmptyState
            icon={Inbox}
            title="No open incidents"
            description={`Nothing needs attention for ${account.name}.`}
            className="py-8"
          />
        )}
      </SectionCard>
    </div>
  )
}

function CommitmentList({ items }: { items: NonNullable<(typeof accountCommitments)[string]> }) {
  return (
    <ul className="flex flex-col gap-3 text-[13px]">
      {items.map((c) => (
        <li key={c.text} className="flex items-center justify-between gap-2">
          <span>{c.text}</span>
          {c.tone ? (
            <StatusPill tone={c.tone} label={c.result} className="shrink-0" />
          ) : (
            <span className="shrink-0 text-muted-foreground">{c.result}</span>
          )}
        </li>
      ))}
    </ul>
  )
}

// ---------- Shipments ----------

export function AccountShipmentsPage() {
  const { account } = useAccount()
  const rows = shipments.filter((s) => s.accountId === account.id)
  const groups = modes
    .map((m) => {
      const list = rows.filter((s) => s.mode === m.mode)
      return { key: m.mode, label: m.label, tone: m.tone, meta: `${list.length} shown`, rows: list }
    })
    .filter((g) => g.rows.length > 0)

  if (groups.length === 0) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="No tracked shipments in today’s sample"
        description={`${account.name} has ${account.moving} shipments moving; none are in this demo’s sample.`}
        action={
          <Button asChild variant="secondary">
            <Link to="/shipments">All shipments</Link>
          </Button>
        }
      />
    )
  }
  return (
    <div className="flex flex-col gap-6">
      <p className="text-[13px] text-muted-foreground">
        Showing the {rows.length} shipments in today’s sample, out of {account.moving} moving.
      </p>
      {groups.map((g) => (
        <ShipmentGroupTable key={g.key} group={g} />
      ))}
    </div>
  )
}

// ---------- Incidents ----------

export function AccountIncidentsPage() {
  const { account } = useAccount()
  const open = accountIncidents(account.id)
  return open.length ? (
    <AccountIncidentsTable rows={open} />
  ) : (
    <EmptyState icon={Inbox} title="No open incidents" description={`Nothing needs attention for ${account.name}.`} />
  )
}

// ---------- Contract ----------

export function AccountContractPage() {
  const { account } = useAccount()
  const commitments = accountCommitments[account.id]
  if (!commitments) return <NoDetail icon={FileText} title="No contract on file" />
  return (
    <SectionCard title="Contract commitments" description={`${account.tier} · customer since ${account.since}`} className="max-w-2xl">
      <CommitmentList items={commitments} />
    </SectionCard>
  )
}

// ---------- Contacts & messages ----------

const channels = [
  { value: "all", label: "All" },
  { value: "email", label: "Email" },
  { value: "portal", label: "Portal" },
] as const
type Channel = (typeof channels)[number]["value"]
type Message = NonNullable<(typeof accountMessages)[string]>[number]

/** Account-wide notices go out through the customer portal; everything else is email. */
const channelOf = (m: Message): Exclude<Channel, "all"> => (m.context === "Account notice" ? "portal" : "email")

export function AccountContactsPage() {
  const { account } = useAccount()
  const contacts = accountContacts[account.id] ?? []
  const messages = accountMessages[account.id] ?? []
  const [channel, setChannel] = useState<Channel>("all")
  const shown = messages.filter((m) => channel === "all" || channelOf(m) === channel)

  return (
    <div className="flex flex-wrap items-start gap-6">
      <section aria-labelledby="contacts-title" className="flex min-w-0 flex-[1_1_340px] flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h3 id="contacts-title">Who to contact, in order</h3>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary-text"
            onClick={() => toast("Add contact", { description: "Demo only: contacts sync from the CRM." })}
          >
            <Plus aria-hidden="true" />
            Add contact
          </Button>
        </div>
        {contacts.length === 0 ? (
          <NoDetail icon={UsersRound} title="No contacts yet" />
        ) : (
          <ol className="flex flex-col gap-3">
            {contacts.map((c) => (
              <li key={c.email} className="flex gap-3 rounded-xl border bg-card px-4 py-3.5 shadow-card">
                <Badge variant={c.order === 1 ? "primary" : "default"} aria-label={`Contact ${c.order}`}>
                  {c.order}
                </Badge>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-[13px] text-muted-foreground">{c.title}</p>
                  <p className="mt-1.5 text-[13px] break-words">
                    <a href={`mailto:${c.email}`} className="text-primary-text hover:underline">
                      {c.email}
                    </a>
                    {c.phone ? (
                      <>
                        {" · "}
                        <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="whitespace-nowrap hover:underline">
                          {c.phone}
                        </a>
                      </>
                    ) : null}
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted-foreground">{c.preference}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="messages-title" className="flex min-w-0 flex-[999_1_520px] flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h3 id="messages-title">Messages</h3>
          <SegmentedControl aria-label="Channel" options={channels} value={channel} onValueChange={setChannel} />
        </div>
        {messages.length === 0 ? (
          <NoDetail icon={Inbox} title="No messages yet" />
        ) : shown.length === 0 ? (
          <EmptyState icon={Inbox} title="No messages on this channel" className="py-8" />
        ) : (
          <ul className="flex flex-col gap-3">
            {shown.map((m) => (
              <li key={m.subject}>
                <MessageCard message={m} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}

function MessageCard({ message: m }: { message: Message }) {
  const by = personById(m.byId)
  const isIncident = /^INC-\d+$/.test(m.context)
  return (
    <article className={cn("rounded-xl border bg-card px-[18px] shadow-card", m.body ? "py-4" : "py-3.5")}>
      <div className="flex justify-between gap-3">
        <div className="min-w-0">
          <p className="font-semibold">{m.subject}</p>
          <p className="text-[13px] text-muted-foreground">
            {isIncident ? (
              <Link to={`/incidents/${m.context}`} className="hover:underline">
                {m.context}
              </Link>
            ) : (
              m.context
            )}{" "}
            · to {m.to} · by {by?.name ?? "—"} · {m.when}
          </p>
        </div>
        <StatusPill tone={m.state === "Read" ? "green" : "grey"} label={m.state} className="shrink-0" />
      </div>
      {m.body ? (
        <div className="mt-3 flex flex-col gap-2 rounded-lg bg-raised px-4 py-3.5 text-[13px]">
          {m.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ) : null}
      {m.reply ? (
        <div className="mt-3 flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-[11px] font-semibold text-brand"
          >
            {m.reply.initials}
          </span>
          <div className="flex-1 rounded-lg border bg-card px-3 py-2.5 text-[13px]">
            <p>
              <b className="font-semibold">{m.reply.from}</b> <span className="text-muted-foreground">replied {m.reply.when}</span>
            </p>
            <p className="mt-1">{m.reply.text}</p>
          </div>
        </div>
      ) : null}
    </article>
  )
}
