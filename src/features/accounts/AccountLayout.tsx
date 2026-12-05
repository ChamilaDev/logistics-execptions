import { Link, Outlet, useParams } from "react-router-dom"
import { ChevronRight, SearchX } from "lucide-react"

import { Chip } from "@/components/common/Chip"
import { EmptyState } from "@/components/common/EmptyState"
import { RouteTabs } from "@/components/common/RouteTabs"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { accounts, personById } from "@/data/mock-data"
import { accountHealth } from "@/lib/status"

/** Account header placeholder + route tabs for /accounts/:id/* */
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

  const health = accountHealth[account.health]
  const base = `/accounts/${account.id}`
  return (
    <Page title={account.name}>
      <div className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-muted-foreground">
          <Link to="/accounts" className="hover:text-foreground hover:underline">
            Accounts
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span aria-current="page">{account.name}</span>
        </nav>
        <div className="flex flex-wrap items-center gap-2">
          <Chip variant="primary">{account.tier}</Chip>
          <StatusPill tone={health.tone} label={health.label} />
        </div>
        <PageHeader
          title={account.name}
          subtitle={`${account.sector} · ${account.city} · customer since ${account.since} · managed by ${personById(account.managerId)?.name ?? "—"}`}
        />
      </div>
      <RouteTabs
        aria-label="Account sections"
        tabs={[
          { to: base, label: "Overview", end: true },
          { to: `${base}/contacts`, label: "Contacts & messages" },
        ]}
      />
      <Outlet />
    </Page>
  )
}
