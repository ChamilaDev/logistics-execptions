import { useMemo, useState, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { Download, Lock, Search, SearchX, ShieldCheck, Tag, UserRound, X } from "lucide-react"
import { toast } from "sonner"

import { DriftwatchAvatar } from "@/components/common/DriftwatchAvatar"
import { EmptyState } from "@/components/common/EmptyState"
import { FilterMenu } from "@/components/common/FilterMenu"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ledger, personById, workspace } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import {
  ENTRIES_TODAY,
  displayHash,
  longWhen,
  matchesEntry,
  personOptions,
  toCsv,
  typeOptions,
  whoName,
  type LedgerEntry,
  type LedgerRange,
} from "./ledgerModel"

const ranges = [
  { value: "today", label: "Today" },
  { value: "7d", label: "7 days" },
  { value: "all", label: "All" },
] as const

export function LedgerPage() {
  const [query, setQuery] = useState("")
  const [people, setPeople] = useState<Set<string>>(new Set())
  const [types, setTypes] = useState<Set<string>>(new Set())
  const [range, setRange] = useState<LedgerRange>("today")
  const [selectedId, setSelectedId] = useState<string | null>("lg_7Hq2Xc91")

  const rows = useMemo(() => ledger.filter((e) => matchesEntry(e, { query, people, types })), [query, people, types])
  const selected = ledger.find((e) => e.id === selectedId) ?? null
  const filtered = query.trim() !== "" || people.size + types.size > 0
  const countText =
    range === "today"
      ? filtered
        ? `${rows.length} of the latest ${ledger.length} shown · ${ENTRIES_TODAY} entries today`
        : `${ENTRIES_TODAY} entries today`
      : `Latest ${ledger.length} shown; older entries are in the archive export`

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(rows)], { type: "text/csv" }))
    const a = document.createElement("a")
    a.href = url
    a.download = "driftwatch-ledger.csv"
    a.click()
    URL.revokeObjectURL(url)
    toast.success("Ledger exported", { description: `${rows.length} entries as CSV.` })
  }

  return (
    <Page title="Ledger" className="xl:flex-row xl:items-start xl:pr-0">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1>Ledger</h1>
            <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <Lock className="size-3.5 shrink-0" aria-hidden="true" />A permanent record of every change in {workspace.name}. Entries can’t
              be edited or deleted.
            </p>
          </div>
          <Button variant="secondary" onClick={exportCsv} disabled={rows.length === 0}>
            <Download aria-hidden="true" />
            Export
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex h-8 w-[240px] items-center gap-1.5 rounded-md border border-input bg-card px-2.5 text-muted-foreground shadow-xs focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
            <Search className="size-4 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search the ledger"
              placeholder="Search actions, IDs, people"
              className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>
          <FilterMenu label="Person" icon={UserRound} options={personOptions} value={people} onChange={setPeople} />
          <FilterMenu label="Type" icon={Tag} options={typeOptions} value={types} onChange={setTypes} />
          <SegmentedControl aria-label="Time range" options={ranges} value={range} onValueChange={setRange} />
          <span className="ml-auto text-[13px] text-muted-foreground" aria-live="polite">
            {countText}
          </span>
        </div>

        {rows.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No entries match"
            description="Try another search, person or type."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery("")
                  setPeople(new Set())
                  setTypes(new Set())
                }}
              >
                Clear filters
              </Button>
            }
          />
        ) : (
          <LedgerTable rows={rows} selectedId={selectedId} onSelect={setSelectedId} />
        )}
      </div>

      {selected ? <EntryDetails entry={selected} onClose={() => setSelectedId(null)} /> : null}
    </Page>
  )
}

type LedgerTableProps = { rows: LedgerEntry[]; selectedId: string | null; onSelect: (id: string) => void }

function LedgerTable({ rows, selectedId, onSelect }: LedgerTableProps) {
  return (
    <Table className="min-w-[720px]">
      <TableHeader>
        <TableRow>
          <TableHead>When</TableHead>
          <TableHead>Who</TableHead>
          <TableHead>Action</TableHead>
          <TableHead className="text-center">Type</TableHead>
          <TableHead>On</TableHead>
          <TableHead>Change</TableHead>
          <TableHead className="hidden text-center 2xl:table-cell">Source</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((e) => {
          const selected = e.id === selectedId
          return (
            <TableRow
              key={e.id}
              data-state={selected ? "selected" : undefined}
              aria-selected={selected}
              onClick={() => onSelect(e.id)}
              className="cursor-pointer"
            >
              <TableCell className="whitespace-nowrap text-muted-foreground">{e.when}</TableCell>
              <TableCell>
                <span className="flex items-center gap-2 whitespace-nowrap">
                  {e.personId ? <PersonAvatar personId={e.personId} size="sm" tooltip={false} /> : <DriftwatchAvatar size="sm" />}
                  <span className="truncate">{whoName(e)}</span>
                </span>
              </TableCell>
              <TableCell className="whitespace-nowrap">
                {/* The action is the row's keyboard target; clicking anywhere on the row does the same. */}
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={(ev) => {
                    ev.stopPropagation()
                    onSelect(e.id)
                  }}
                  className="rounded-sm text-left font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
                >
                  {e.action}
                </button>
              </TableCell>
              <TableCell className="px-2 text-center">
                <StatusPill tone={e.tone} label={e.type} />
              </TableCell>
              <TableCell className="max-w-[110px] truncate font-mono text-xs" title={e.target}>
                {e.target}
              </TableCell>
              <TableCell className="max-w-[160px] truncate" title={e.change}>
                {e.change}
              </TableCell>
              <TableCell className="hidden text-center text-muted-foreground 2xl:table-cell">{e.source}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

function EntryDetails({ entry: e, onClose }: { entry: LedgerEntry; onClose: () => void }) {
  const person = e.personId ? personById(e.personId) : null
  const index = ledger.findIndex((x) => x.id === e.id)
  const previous = ledger[index + 1]
  const hash = "hash" in e && e.hash ? e.hash : displayHash(e.id)
  const prev = "prev" in e && e.prev ? e.prev : previous ? displayHash(previous.id) : "genesis"
  const before = "before" in e ? e.before : undefined
  const after = "after" in e ? e.after : undefined
  const isIncident = /^INC-\d+$/.test(e.target)

  const rows: { label: string; value: ReactNode; className?: string }[] = [
    { label: "Who", value: whoName(e) },
    { label: "Role", value: person?.role ?? "Automatic rule" },
    {
      label: "On",
      value: isIncident ? (
        <Link to={`/incidents/${e.target}`} className="text-primary-text hover:underline">
          {e.target}
        </Link>
      ) : (
        e.target
      ),
    },
    ...(before !== undefined && after !== undefined
      ? [
          { label: "Before", value: before },
          { label: "After", value: after, className: "font-semibold" },
        ]
      : [{ label: "Change", value: e.change }]),
    {
      label: "Source",
      value:
        e.source === "Web app" && person ? `Web app · ${person.team.includes("Rotterdam") ? "Rotterdam office" : person.team}` : e.source,
    },
    { label: "Entry", value: e.id, className: "font-mono text-xs leading-5" },
  ]

  return (
    <aside
      aria-labelledby="entry-title"
      className="flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-card xl:sticky xl:top-0 xl:w-[340px] xl:flex-none xl:self-stretch xl:rounded-none xl:border-0 xl:border-l xl:bg-transparent xl:px-6 xl:py-0 xl:shadow-none"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 id="entry-title">{e.action}</h3>
          <p className="text-[13px] text-muted-foreground">{longWhen(e.when)}</p>
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close entry details" onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 text-[13px]">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className={cn("text-right break-words", r.className)}>{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="rounded-lg bg-raised px-3.5 py-3">
        <p className="flex items-center gap-1.5 text-[13px] font-semibold">
          <ShieldCheck className="size-4 text-success-text" aria-hidden="true" />
          Chain verified
        </p>
        <p className="mt-1.5 font-mono text-xs break-all text-muted-foreground">
          this {hash}
          <br />
          prev {prev}
        </p>
        <p className="mt-1.5 text-[13px] text-muted-foreground">Fixes are added as new entries; nothing is overwritten.</p>
      </div>
    </aside>
  )
}
