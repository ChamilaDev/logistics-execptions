import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Plus, SearchX } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { ProgressBar } from "@/components/common/ProgressBar"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { SeverityPill } from "@/components/common/SeverityPill"
import { StatCard } from "@/components/common/StatCard"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { decisionStats, decisions as initialDecisions, eur, type Decision } from "@/data/mock-data"
import { decisionStage, toneClasses, type DecisionStage } from "@/lib/status"
import { cn } from "@/lib/utils"
import { DecisionActions, DecisionCard } from "./DecisionCard"
import { applyAction, isMine, stageCounts, stages, waitingOnMe, type DecisionAction } from "./decisionsModel"

const viewOptions = [
  { value: "kanban", label: "Kanban" },
  { value: "table", label: "Table" },
] as const
type View = (typeof viewOptions)[number]["value"]

const actionToast: Record<DecisionAction, (d: Decision) => string> = {
  approve: (d) => `Approved ${d.title}${d.cost !== null ? ` · ${eur(d.cost)}` : ""}`,
  decline: (d) => `Declined ${d.title}`,
  start: (d) => `Started ${d.title}`,
}

export function DecisionsPage() {
  const [items, setItems] = useState<Decision[]>(initialDecisions)
  const [onlyMine, setOnlyMine] = useState(false)
  const [view, setView] = useState<View>("kanban")
  /** Spend approved in this session, added to the weekly total. */
  const [approvedSpend, setApprovedSpend] = useState(0)

  const visible = useMemo(() => (onlyMine ? items.filter(isMine) : items), [items, onlyMine])
  const counts = stageCounts(items)
  const waiting = items.filter(waitingOnMe)
  const committed = decisionStats.committedWeek + approvedSpend
  const budgetPct = Math.round((committed / decisionStats.budget) * 100)

  const act = (d: Decision, action: DecisionAction) => {
    const before = items
    const spend = action === "approve" ? (d.cost ?? 0) : 0
    setItems((list) => list.map((x) => (x.incidentId === d.incidentId ? applyAction(x, action) : x)))
    setApprovedSpend((s) => s + spend)
    const to = decisionStage[applyAction(d, action).stage].label
    toast.success(actionToast[action](d), {
      description: `Moved to ${to}.`,
      action: {
        label: "Undo",
        onClick: () => {
          setItems(before)
          setApprovedSpend((s) => s - spend)
        },
      },
    })
  }

  return (
    <Page title="Decisions" className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1>Decisions</h1>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Every recovery that changes cost or arrival time, from choosing a playbook to done.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-[13px]">
            <Switch id="only-mine" checked={onlyMine} onCheckedChange={setOnlyMine} />
            <label htmlFor="only-mine">Only mine</label>
          </div>
          <SegmentedControl aria-label="View" options={viewOptions} value={view} onValueChange={setView} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatCard
          label="Waiting for your approval"
          value={waiting.length}
          valueTone={waiting.length > 0 ? "purple" : "default"}
          hint={
            waiting.length ? waiting.map((d) => `${d.cost !== null ? eur(d.cost) : "—"} · ${d.incidentId}`).join(", ") : "Nothing waiting"
          }
        />
        <StatCard label="Committed this week" value={eur(committed)} hint={`${budgetPct}% of ${eur(decisionStats.budget)} budget`}>
          <ProgressBar
            value={budgetPct}
            tone={budgetPct > 90 ? "red" : "blue"}
            aria-label="Weekly recovery budget used"
            className="mt-1.5"
          />
        </StatCard>
        <StatCard
          label="Hours won back"
          value={`${decisionStats.hoursWonBack} h`}
          hint={`across ${decisionStats.finished} finished recoveries`}
        />
        <StatCard
          label="Commitments saved"
          value={`${decisionStats.commitmentsSaved} of ${decisionStats.finished}`}
          valueTone="success"
          hint="arrived inside the slot"
        />
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Nothing of yours on the board"
          description="Turn off “Only mine” to see every decision."
          action={
            <Button variant="secondary" onClick={() => setOnlyMine(false)}>
              Show all
            </Button>
          }
        />
      ) : view === "kanban" ? (
        <Board items={visible} counts={counts} onAction={act} />
      ) : (
        <DecisionTable items={visible} onAction={act} />
      )}
    </Page>
  )
}

type BoardProps = { items: Decision[]; counts: Record<DecisionStage, number>; onAction: (d: Decision, a: DecisionAction) => void }

function Board({ items, counts, onAction }: BoardProps) {
  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid min-w-[1060px] grid-cols-5 items-start gap-3">
        {stages.map((stage) => {
          const { label, tone } = decisionStage[stage]
          const cards = items.filter((d) => d.stage === stage)
          const headingId = `stage-${stage}`
          return (
            <section key={stage} aria-labelledby={headingId} className="overflow-hidden rounded-xl bg-raised">
              <div className={cn("flex items-center justify-between px-3 py-2.5 font-semibold", toneClasses[tone])}>
                <h2 id={headingId} className="font-sans text-sm font-semibold text-inherit">
                  {label}
                </h2>
                <span aria-label={`${counts[stage]} decisions`}>{counts[stage]}</span>
              </div>
              <div className="flex flex-col gap-2.5 p-2.5">
                {cards.map((d) => (
                  <DecisionCard key={d.incidentId} decision={d} onAction={onAction} />
                ))}
                {counts[stage] > cards.length ? (
                  <p className="px-1 text-xs text-muted-foreground">+{counts[stage] - cards.length} more not shown</p>
                ) : null}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground"
                  onClick={() => toast("Pick an incident to add a decision", { description: "Demo only." })}
                >
                  <Plus aria-hidden="true" />
                  Add
                </Button>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function DecisionTable({ items, onAction }: { items: Decision[]; onAction: (d: Decision, a: DecisionAction) => void }) {
  const rows = [...items].sort((a, b) => stages.indexOf(a.stage) - stages.indexOf(b.stage))
  return (
    <Table className="min-w-[1100px] table-fixed">
      <colgroup>
        {["9%", "20%", "15%", "13%", "9%", "8%", "11%", "4%", "11%"].map((w, i) => (
          <col key={i} style={{ width: w }} />
        ))}
      </colgroup>
      <TableHeader>
        <TableRow>
          <TableHead>Incident</TableHead>
          <TableHead>Decision</TableHead>
          <TableHead>Account</TableHead>
          <TableHead className="text-center">Stage</TableHead>
          <TableHead className="text-center">Severity</TableHead>
          <TableHead className="text-right">Cost</TableHead>
          <TableHead>Effect</TableHead>
          <TableHead className="text-center">Owner</TableHead>
          <TableHead className="text-center">Action</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((d) => {
          const st = decisionStage[d.stage]
          return (
            <TableRow key={d.incidentId}>
              <TableCell className="font-mono text-xs">
                <Link to={`/incidents/${d.incidentId}`} className="text-primary-text hover:underline">
                  {d.incidentId}
                </Link>
              </TableCell>
              <TableCell>
                <span className="block truncate font-semibold">{d.title}</span>
                <span className="block truncate text-xs text-muted-foreground">{d.footer}</span>
              </TableCell>
              <TableCell className="truncate">{d.account}</TableCell>
              <TableCell className="px-2 text-center">
                <StatusPill tone={st.tone} label={st.label} />
              </TableCell>
              <TableCell className="px-2 text-center">
                <SeverityPill severity={d.severity} />
              </TableCell>
              <TableCell className="text-right tabular-nums">{d.cost !== null ? eur(d.cost) : "—"}</TableCell>
              <TableCell className={cn("truncate", d.cost !== null && "font-medium text-success-text")}>{d.effect ?? "—"}</TableCell>
              <TableCell className="text-center">
                <span className="inline-flex justify-center">
                  <PersonAvatar personId={d.ownerId} size="sm" />
                </span>
              </TableCell>
              <TableCell className="text-center">
                <span className="inline-flex justify-center">
                  <DecisionActions decision={d} onAction={onAction} />
                </span>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
