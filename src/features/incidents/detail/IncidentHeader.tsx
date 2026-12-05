import { Link } from "react-router-dom"
import { ChevronDown, ChevronRight, Ellipsis } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { IncidentStatusPill } from "@/components/common/IncidentStatusPill"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { RouteTabs } from "@/components/common/RouteTabs"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { accountById, currentUserId, incidentDetail, people, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import { headerStatus, isFeatured, tabStage, type IncidentOutletContext, type IncidentTab } from "./incidentContext"

type IncidentHeaderProps = IncidentOutletContext & { tab: IncidentTab }

export function IncidentHeader({ tab, incident, ownerId, assign, messagesSent }: IncidentHeaderProps) {
  const featured = isFeatured(incident)
  const account = accountById(incident.accountId)
  const status = headerStatus(incident, tab, ownerId)
  const owned = ownerId !== null || (featured && tab !== "timeline")
  const stage = Math.max(tabStage[tab], ownerId && tab === "timeline" ? tabStage.playbooks : 0)
  const base = `/incidents/${incident.id}`
  const msgCount = tab === "close" ? Math.max(1, messagesSent) : messagesSent

  const takeOwnership = () => {
    const previous = ownerId
    assign(currentUserId)
    toast.success(`You own ${incident.id}`, {
      description: "Status changed to Working on it.",
      action: { label: "Undo", onClick: () => assign(previous) },
    })
  }

  const reassign = (personId: string) => {
    assign(personId)
    toast.success(`${incident.id} reassigned to ${personById(personId)?.name ?? "someone else"}`)
  }

  return (
    <header className="flex flex-col gap-4">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/incidents" className="hover:text-foreground hover:underline">
          Incidents
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span aria-current="page">{incident.id}</span>
      </nav>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-[1_1_520px]">
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <SeverityPill severity={incident.severity} />
            <IncidentStatusPill status={status} />
            <Chip>{incident.cause}</Chip>
          </div>
          <h1>{featured ? incidentDetail.headline : incident.title}</h1>
          <p className="mt-1 text-muted-foreground">
            {incident.id} · Shipment <b className="font-semibold text-foreground">{incident.shipmentId}</b> ·{" "}
            <Link to={`/accounts/${account.id}`} className="text-primary-text hover:underline">
              {account.name}
            </Link>
            {account.tier === "Key account" ? " (key account)" : null}
            {featured
              ? ` · ${incidentDetail.route} · ${incidentDetail.equipment} · opened ${incidentDetail.opened}`
              : ` · ${incident.location} · updated ${incident.updated}`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {owned ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button>
                  Reassign
                  <ChevronDown aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-60">
                <DropdownMenuLabel>Reassign to</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {people
                  .filter((p) => p.status === "active")
                  .map((p) => (
                    <DropdownMenuItem key={p.id} onSelect={() => reassign(p.id)}>
                      <PersonAvatar personId={p.id} size="sm" tooltip={false} />
                      <span className="truncate">{p.name}</span>
                      {p.id === ownerId ? <span className="ml-auto text-xs text-muted-foreground">Owner</span> : null}
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={takeOwnership}>Take ownership</Button>
          )}
          <Button
            variant="secondary"
            onClick={() => toast(`${incident.id} escalated to Jonas Berg`, { description: "Demo only: nobody was paged." })}
          >
            Escalate
          </Button>
          <Button asChild variant="secondary">
            <Link to={`${base}/updates`}>Message account</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to={`${base}/close`}>Close incident</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon" aria-label="More actions">
                <Ellipsis aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onSelect={() => {
                  void navigator.clipboard?.writeText(window.location.href)
                  toast.success("Link copied")
                }}
              >
                Copy link
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => toast("Severity changes need a reason", { description: "Demo only." })}>
                Change severity…
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => toast("Pick an incident to merge into", { description: "Demo only." })}>
                Merge into another incident…
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <ProgressCard stage={stage} />
        <BreachBox tab={tab} featured={featured} breachIn={incident.breachIn} />
      </div>

      <RouteTabs
        aria-label="Incident sections"
        tabs={[
          { to: base, label: "Timeline", count: featured ? 11 : undefined, end: true },
          { to: `${base}/playbooks`, label: "Playbooks", count: featured ? incidentDetail.playbooks.length : undefined },
          { to: `${base}/updates`, label: "Account updates", count: featured ? msgCount : undefined },
          { to: `${base}/close`, label: "Close-out" },
        ]}
      />
    </header>
  )
}

function ProgressCard({ stage }: { stage: number }) {
  const steps = incidentDetail.steps
  return (
    <div className="rounded-xl bg-raised px-4 py-3 md:col-span-2">
      <div className="flex justify-between gap-3 text-[13px]">
        <b className="font-semibold">Progress</b>
        <span className="text-muted-foreground">
          Step {stage + 1} of {steps.length} · {steps[stage]}
        </span>
      </div>
      <ol className="mt-2.5 grid grid-cols-6 gap-1" aria-label="Incident progress">
        {steps.map((name, i) => {
          const state = i < stage ? "done" : i === stage ? "current" : "todo"
          return (
            <li key={name} aria-current={state === "current" ? "step" : undefined}>
              <div
                className={cn(
                  "h-2 rounded-full",
                  state === "done" && "bg-vivid-green",
                  state === "current" && "bg-primary",
                  state === "todo" && "bg-border",
                )}
              />
              <p
                className={cn(
                  "mt-1.5 truncate text-[13px]",
                  state === "done" && "text-foreground",
                  state === "current" && "font-semibold text-primary-text",
                  state === "todo" && "text-muted-foreground",
                )}
              >
                {name}
                <span className="sr-only">{state === "done" ? " (done)" : state === "todo" ? " (to do)" : ""}</span>
              </p>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function BreachBox({ tab, featured, breachIn }: { tab: IncidentTab; featured: boolean; breachIn: string | null }) {
  const arrived = featured && tab === "close"
  const value = !featured ? (breachIn ?? "No commitment") : tab === "timeline" ? "3 h 40 m" : "3 h 12 m"
  return (
    <div className={cn("rounded-xl px-4 py-3", arrived ? "bg-raised" : "bg-status-red-bg")}>
      <p className="text-[13px] font-semibold">{arrived ? "Expected arrival" : "Breach in"}</p>
      <p
        className={cn(
          "font-heading text-[22px] leading-[30px] font-semibold",
          arrived ? "text-success-text" : "text-danger-text",
        )}
      >
        {arrived ? "4 Dec, 04:50" : value}
      </p>
      <p className="text-[13px] text-muted-foreground">
        Commitment: {featured ? incidentDetail.commitment : "see shipment"}
      </p>
    </div>
  )
}
