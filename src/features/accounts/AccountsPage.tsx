import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowUpDown, Plus, SearchX, Tag, UserRound } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { EmptyState } from "@/components/common/EmptyState"
import { FilterMenu } from "@/components/common/FilterMenu"
import { ProgressBar } from "@/components/common/ProgressBar"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accounts, incidentTotals, personById, type Account } from "@/data/mock-data"
import { accountHealth, type AccountHealth } from "@/lib/status"
import { cn } from "@/lib/utils"
import { AccountTile, TierChip } from "./accountUi"
import { onTimeTone } from "./accountFormat"

type HealthFilter = "all" | AccountHealth
type SortKey = "health" | "name" | "onTime" | "incidents"
type View = "cards" | "table"

const healthOrder: Record<AccountHealth, number> = { at_risk: 0, watch: 1, healthy: 2 }
const sortLabels: Record<SortKey, string> = { health: "Health", name: "Name", onTime: "On time", incidents: "Incidents" }
const sorters: Record<SortKey, (a: Account, b: Account) => number> = {
  health: (a, b) => healthOrder[a.health] - healthOrder[b.health] || b.openIncidents - a.openIncidents || a.name.localeCompare(b.name),
  name: (a, b) => a.name.localeCompare(b.name),
  onTime: (a, b) => a.onTime30d - b.onTime30d,
  incidents: (a, b) => b.openIncidents - a.openIncidents || a.name.localeCompare(b.name),
}

const tiers: Account["tier"][] = ["Key account", "Priority", "Standard"]
const tierOptions = tiers.map((t) => ({ value: t, label: t }))
const managerOptions = [...new Set(accounts.map((a) => a.managerId))].map((id) => ({ value: id, label: personById(id)?.name ?? id }))
const viewOptions = [
  { value: "cards", label: "Cards" },
  { value: "table", label: "Table" },
] as const

export function AccountsPage() {
  const [health, setHealth] = useState<HealthFilter>("all")
  const [tierFilter, setTierFilter] = useState<Set<string>>(new Set())
  const [managers, setManagers] = useState<Set<string>>(new Set())
  const [sort, setSort] = useState<SortKey>("health")
  const [view, setView] = useState<View>("cards")

  // Chip counts respect the tier/manager filters, so they always match what clicking shows.
  const base = useMemo(
    () => accounts.filter((a) => (tierFilter.size === 0 || tierFilter.has(a.tier)) && (managers.size === 0 || managers.has(a.managerId))),
    [tierFilter, managers],
  )
  const rows = useMemo(() => base.filter((a) => health === "all" || a.health === health).sort(sorters[sort]), [base, health, sort])
  const chips: { value: HealthFilter; label: string; count: number }[] = [
    { value: "all", label: "All", count: base.length },
    ...(Object.keys(accountHealth) as AccountHealth[]).map((h) => ({
      value: h,
      label: accountHealth[h].label,
      count: base.filter((a) => a.health === h).length,
    })),
  ]
  const clear = () => {
    setHealth("all")
    setTierFilter(new Set())
    setManagers(new Set())
  }

  return (
    <Page title="Accounts" className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1>Accounts</h1>
            <Chip>{accounts.length} accounts</Chip>
          </div>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            {incidentTotals.accountsAffected} accounts are affected by open incidents. Accounts at risk are shown first.
          </p>
        </div>
        <div className="flex gap-2">
          <SegmentedControl aria-label="View" options={viewOptions} value={view} onValueChange={setView} />
          <Button onClick={() => toast("Add account opens the CRM import", { description: "Demo only." })}>
            <Plus aria-hidden="true" />
            Add account
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filter by health" className="flex flex-wrap gap-2">
          {chips.map((c) => (
            <button
              key={c.value}
              type="button"
              aria-pressed={health === c.value}
              onClick={() => setHealth(c.value)}
              className={cn(
                "inline-flex h-8 items-center rounded-full px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40",
                health === c.value ? "bg-primary-soft text-primary-text" : "bg-raised text-foreground hover:bg-hover",
              )}
            >
              {c.label} · {c.count}
            </button>
          ))}
        </div>
        <span className="flex-1" />
        <FilterMenu label="Tier" icon={Tag} options={tierOptions} value={tierFilter} onChange={setTierFilter} />
        <FilterMenu label="Account manager" icon={UserRound} options={managerOptions} value={managers} onChange={setManagers} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm">
              <ArrowUpDown aria-hidden="true" />
              Sort: {sortLabels[sort]}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel className="text-xs text-muted-foreground">Sort by</DropdownMenuLabel>
            <DropdownMenuRadioGroup value={sort} onValueChange={(v) => setSort(v as SortKey)}>
              {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                <DropdownMenuRadioItem key={k} value={k}>
                  {sortLabels[k]}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No accounts match"
          description="Try another health filter, tier or account manager."
          action={
            <Button variant="secondary" onClick={clear}>
              Clear filters
            </Button>
          }
        />
      ) : view === "cards" ? (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((a) => (
            <li key={a.id} className="contents">
              <AccountCard account={a} />
            </li>
          ))}
        </ul>
      ) : (
        <AccountsTable rows={rows} />
      )}
    </Page>
  )
}

function AccountCard({ account: a }: { account: Account }) {
  const h = accountHealth[a.health]
  return (
    <article className="relative flex flex-col gap-3.5 rounded-xl border bg-card px-[18px] py-4 shadow-card transition-colors focus-within:ring-[3px] focus-within:ring-ring/40 hover:border-primary/40">
      <div className="flex items-center gap-3">
        <AccountTile account={a} />
        <div className="min-w-0 flex-1">
          {/* Stretched link: the whole card is clickable, one tab stop. */}
          <Link
            to={`/accounts/${a.id}`}
            className="block truncate font-heading text-base leading-[22px] font-semibold text-foreground outline-none after:absolute after:inset-0 after:rounded-xl hover:underline"
          >
            {a.name}
          </Link>
          <p className="truncate text-[13px] text-muted-foreground">
            {a.sector} · {a.city}
          </p>
        </div>
        <StatusPill tone={h.tone} label={h.label} />
      </div>
      <dl className="grid grid-cols-3 gap-2">
        <Fact label="Moving" value={String(a.moving)} />
        <Fact label="Incidents" value={String(a.openIncidents)} />
        <Fact label="On time · 30 d" value={`${a.onTime30d}%`} />
      </dl>
      <ProgressBar value={a.onTime30d} tone={onTimeTone(a.onTime30d)} aria-label={`${a.name} on time, last 30 days`} />
      <div className="flex items-center justify-between gap-2 text-[13px]">
        <TierChip tier={a.tier} />
        <span className="truncate text-muted-foreground">
          {personById(a.managerId)?.name} · {a.note}
        </span>
      </div>
    </article>
  )
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  )
}

function AccountsTable({ rows }: { rows: Account[] }) {
  return (
    <Table className="min-w-[1000px] table-fixed">
      <colgroup>
        {["26%", "10%", "11%", "8%", "8%", "15%", "11%", "11%"].map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead className="text-left">Account</TableHead>
          <TableHead className="text-center">Health</TableHead>
          <TableHead className="text-center">Tier</TableHead>
          <TableHead className="text-right">Moving</TableHead>
          <TableHead className="text-right">Incidents</TableHead>
          <TableHead>On time · 30 d</TableHead>
          <TableHead>Manager</TableHead>
          <TableHead>Note</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((a) => {
          const h = accountHealth[a.health]
          return (
            <TableRow key={a.id}>
              <TableCell>
                <div className="flex min-w-0 items-center gap-2.5">
                  <AccountTile account={a} className="size-8 rounded-lg text-[11px]" />
                  <div className="min-w-0">
                    <Link to={`/accounts/${a.id}`} className="block truncate font-semibold text-foreground hover:underline">
                      {a.name}
                    </Link>
                    <span className="block truncate text-xs text-muted-foreground">
                      {a.sector} · {a.city}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell className="px-2 text-center">
                <StatusPill tone={h.tone} label={h.label} />
              </TableCell>
              <TableCell className="text-center">
                <TierChip tier={a.tier} />
              </TableCell>
              <TableCell className="text-right tabular-nums">{a.moving}</TableCell>
              <TableCell className="text-right tabular-nums">{a.openIncidents}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <ProgressBar value={a.onTime30d} tone={onTimeTone(a.onTime30d)} aria-label={`${a.name} on time`} className="flex-1" />
                  <span className="w-12 text-right tabular-nums">{a.onTime30d}%</span>
                </div>
              </TableCell>
              <TableCell className="truncate">{personById(a.managerId)?.name}</TableCell>
              <TableCell className="truncate text-muted-foreground" title={a.note}>
                {a.note}
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
