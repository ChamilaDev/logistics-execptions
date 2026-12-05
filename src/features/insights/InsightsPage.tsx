import { useMemo, useState } from "react"
import { Building2, CalendarClock, Download, MapPin, SearchX } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { FilterMenu } from "@/components/common/FilterMenu"
import { ProgressBar } from "@/components/common/ProgressBar"
import { SectionCard } from "@/components/common/SectionCard"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { SeverityPill } from "@/components/common/SeverityPill"
import { StatCard } from "@/components/common/StatCard"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { accountsHitHardest, eur, fixBySeverity, incidentsByOrigin, incidentsPerDay, insightsKpis } from "@/data/mock-data"
import { IncidentsPerDayChart, type DayPoint } from "./IncidentsPerDayChart"

const ranges = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "quarter", label: "Quarter" },
] as const
type Range = (typeof ranges)[number]["value"]

// Day 1 = 3 November (data runs to yesterday, 2 December).
const START = new Date(Date.UTC(2026, 10, 3))
const fmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" })
const days: DayPoint[] = incidentsPerDay.map((d) => ({
  ...d,
  date: fmt.format(new Date(START.getTime() + (d.day - 1) * 86_400_000)),
}))

const hubOptions = incidentsByOrigin.map((o) => ({ value: o.place, label: o.place }))
const accountOptions = accountsHitHardest.map((a) => ({ value: a.account, label: a.account }))

function downloadCsv(rows: DayPoint[]) {
  const csv = ["date,incidents,storm_elin", ...rows.map((r) => `${r.date},${r.value},${r.storm ? "yes" : "no"}`)].join("\n")
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
  const a = document.createElement("a")
  a.href = url
  a.download = `driftwatch-incidents-per-day-${rows.length}d.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export function InsightsPage() {
  const [range, setRange] = useState<Range>("30d")
  const [hubs, setHubs] = useState<Set<string>>(new Set())
  const [accounts, setAccounts] = useState<Set<string>>(new Set())

  const series = useMemo(() => (range === "7d" ? days.slice(-7) : range === "30d" ? days : []), [range])
  const incidentsValue = range === "30d" ? insightsKpis.incidents : series.reduce((n, d) => n + d.value, 0)
  const origins = incidentsByOrigin.filter((o) => hubs.size === 0 || hubs.has(o.place))
  const originMax = Math.max(...incidentsByOrigin.map((o) => o.count))
  const hardest = accountsHitHardest.filter((a) => accounts.size === 0 || accounts.has(a.account))
  const rangeLabel = range === "7d" ? "last 7 days" : "last 30 days"

  return (
    <Page title="Insights" className="gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1>Insights</h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            How disruptions are trending, what they cost and where they start. Data up to yesterday; today’s live numbers are on Pulse.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl aria-label="Date range" options={ranges} value={range} onValueChange={setRange} />
          <FilterMenu label="Hub" icon={MapPin} options={hubOptions} value={hubs} onChange={setHubs} />
          <FilterMenu label="Account" icon={Building2} options={accountOptions} value={accounts} onChange={setAccounts} />
          <Button
            variant="secondary"
            disabled={series.length === 0}
            onClick={() => {
              downloadCsv(series)
              toast.success("CSV downloaded", { description: `${series.length} days of incident counts.` })
            }}
          >
            <Download aria-hidden="true" />
            Export CSV
          </Button>
          <Button onClick={() => toast("Weekly report scheduled for Monday 08:00", { description: "Demo only: nothing will be sent." })}>
            <CalendarClock aria-hidden="true" />
            Schedule report
          </Button>
        </div>
      </div>

      {range !== "30d" ? (
        <p role="status" className="-mt-2 text-[13px] text-muted-foreground">
          {range === "7d"
            ? "Incident counts cover the last 7 days. Time to fix, commitments and spend are 30-day figures in this demo."
            : "Quarter figures come from the data warehouse export, which isn’t part of this demo. Showing 30-day figures below."}
        </p>
      ) : null}

      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        <StatCard
          label="Incidents"
          value={range === "quarter" ? "—" : incidentsValue.toLocaleString("en-GB")}
          hint={range === "30d" ? insightsKpis.incidentsChange : range === "7d" ? rangeLabel : "No quarter data"}
          hintTone={range === "30d" ? "danger" : "muted"}
        />
        <StatCard label="Median time to fix" value={insightsKpis.medianFix} hint={insightsKpis.medianFixChange} hintTone="success" />
        <StatCard
          label="Commitments kept"
          value={`${insightsKpis.commitmentsKept}%`}
          hint={`of ${insightsKpis.deliveries.toLocaleString("en-GB")} deliveries`}
        />
        <StatCard label="Recovery spend" value={eur(insightsKpis.spend)} hint={`${eur(insightsKpis.perIncident)} per incident`} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <SectionCard
          title="Incidents per day"
          className="lg:col-span-2"
          action={
            <span className="flex gap-3 text-[13px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                Earlier
              </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                Storm Elin week
              </span>
            </span>
          }
          description={hubs.size || accounts.size ? "Daily counts are for the whole network; filters apply to the tables." : undefined}
        >
          {series.length ? (
            <IncidentsPerDayChart data={series} />
          ) : (
            <EmptyState icon={SearchX} title="No daily data for the quarter" description="Switch to 7 or 30 days." className="py-12" />
          )}
        </SectionCard>

        <SectionCard title="Where incidents start">
          {origins.length ? (
            <ul className="flex flex-col gap-3 text-[13px]">
              {origins.map((o) => (
                <li key={o.place}>
                  <div className="flex justify-between gap-2">
                    <span>{o.place}</span>
                    <b className="font-semibold tabular-nums">{o.count}</b>
                  </div>
                  <ProgressBar
                    className="mt-1"
                    value={(o.count / originMax) * 100}
                    tone={o.tone}
                    aria-label={`${o.place}: ${o.count} incidents`}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={SearchX} title="No hubs selected" className="py-8" />
          )}
        </SectionCard>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SectionCard title="Time to fix, by severity">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Severity</TableHead>
                <TableHead className="text-center">Incidents</TableHead>
                <TableHead className="text-center">Median</TableHead>
                <TableHead className="text-center">Within target</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fixBySeverity.map((r) => (
                <TableRow key={r.severity}>
                  <TableCell>
                    <SeverityPill severity={r.severity} />
                  </TableCell>
                  <TableCell className="text-center tabular-nums">{r.count}</TableCell>
                  <TableCell className="text-center">{r.median}</TableCell>
                  <TableCell className="text-center tabular-nums">{r.withinTarget}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </SectionCard>

        <SectionCard title="Accounts hit hardest">
          {hardest.length ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Account</TableHead>
                  <TableHead className="text-center">Incidents</TableHead>
                  <TableHead className="text-center">Kept</TableHead>
                  <TableHead className="text-center">Credits</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hardest.map((a) => (
                  <TableRow key={a.account}>
                    <TableCell>{a.account}</TableCell>
                    <TableCell className="text-center tabular-nums">{a.incidents}</TableCell>
                    <TableCell className="text-center tabular-nums">{a.kept}</TableCell>
                    <TableCell className="text-center tabular-nums">{a.credits}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <EmptyState icon={SearchX} title="No accounts selected" className="py-8" />
          )}
        </SectionCard>
      </div>
    </Page>
  )
}
