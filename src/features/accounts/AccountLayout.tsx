import { Link, Outlet, useParams } from "react-router-dom"
import { ChevronRight, SearchX } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { RouteTabs } from "@/components/common/RouteTabs"
import { StatCard } from "@/components/common/StatCard"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { accountDetail, accounts, personById, type Account } from "@/data/mock-data"
import { accountHealth } from "@/lib/status"
import { AccountTile, TierChip } from "./accountUi"
import { longCity } from "./accountFormat"
import { accountIncidents, contactCount, type AccountOutletContext } from "./accountContext"

const ON_TIME_TARGET = 98

/** /accounts/:id/* — header, stat cards and tabs shared by every account tab. */
export function AccountLayout() {
  const { id } = useParams()
  const account = accounts.find((a) => a.id === id)

  if (!account) {
    return (
      <Page title="Account not found">
        <PageHeader title="Account not found" />
        <EmptyState
          icon={SearchX}
          title={`No account called ${id ?? ""}`}
          description="The link may be out of date."
          action={
            <Button asChild variant="secondary">
              <Link to="/accounts">Back to accounts</Link>
            </Button>
          }
        />
      </Page>
    )
  }

  const context: AccountOutletContext = { account }
  const base = `/accounts/${account.id}`
  const contacts = contactCount(account.id)

  return (
    <Page title={account.name} className="gap-5">
      <AccountHeader account={account} />
      <AccountStats account={account} />
      <RouteTabs
        aria-label="Account sections"
        tabs={[
          { to: base, label: "Overview", end: true },
          { to: `${base}/shipments`, label: "Shipments", count: account.moving },
          { to: `${base}/incidents`, label: "Incidents", count: account.openIncidents },
          { to: `${base}/contacts`, label: "Contacts & messages", count: contacts || undefined },
          { to: `${base}/contract`, label: "Contract" },
        ]}
      />
      <Outlet context={context} />
    </Page>
  )
}

function AccountHeader({ account }: { account: Account }) {
  const health = accountHealth[account.health]
  const manager = personById(account.managerId)
  const firstIncident = accountIncidents(account.id).find((i) => i.onBoard)

  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[13px] text-muted-foreground">
        <Link to="/accounts" className="hover:text-foreground hover:underline">
          Accounts
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span aria-current="page">{account.name}</span>
      </nav>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <AccountTile account={account} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1>{account.name}</h1>
              <TierChip tier={account.tier} />
              <StatusPill tone={health.tone} label={health.label} />
            </div>
            <p className="mt-0.5 text-[13px] text-muted-foreground">
              {account.sector} · {longCity(account.city)} · customer since {account.since}
              {manager ? ` · account manager ${manager.name}` : ""}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => toast(`${account.name} monthly report`, { description: "Demo only: the PDF is not generated." })}
          >
            Monthly report
          </Button>
          {firstIncident ? (
            <Button asChild>
              <Link to={`/incidents/${firstIncident.id}/updates`}>Message account</Link>
            </Button>
          ) : (
            <Button onClick={() => toast(`New message to ${account.name}`, { description: "Demo only." })}>Message account</Button>
          )}
        </div>
      </div>
    </>
  )
}

function AccountStats({ account }: { account: Account }) {
  const detail = accountDetail[account.id]
  const open = accountIncidents(account.id)
  const critical = open.filter((i) => i.severity === "critical").length
  const diff = account.onTime30d - ON_TIME_TARGET
  const lastBy = detail ? personById(detail.lastUpdate.byId) : null

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      <StatCard label="Shipments moving" value={account.moving} />
      <StatCard
        label="Open incidents"
        value={account.openIncidents}
        valueTone={account.openIncidents > 0 ? "danger" : "default"}
        hint={critical > 0 ? `${critical} critical` : "None critical"}
      />
      <StatCard
        label="On time · 30 days"
        value={`${account.onTime30d}%`}
        hint={`Target ${ON_TIME_TARGET}% · ${diff >= 0 ? "+" : "−"}${Math.abs(diff).toFixed(1)} pts`}
        hintTone={diff >= 0 ? "success" : "muted"}
      />
      <StatCard
        label="Temperature excursions"
        value={detail ? detail.excursionsThisQuarter : "—"}
        hint={detail ? "this quarter" : "No sensor data"}
      />
      <StatCard
        label="Last update sent"
        value={detail ? detail.lastUpdate.time : "—"}
        hint={lastBy ? `by ${lastBy.name}` : "No messages logged"}
      />
    </div>
  )
}
