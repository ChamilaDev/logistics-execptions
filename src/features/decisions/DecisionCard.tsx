import { Link } from "react-router-dom"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Button } from "@/components/ui/button"
import { eur, type Decision } from "@/data/mock-data"
import type { DecisionAction } from "./decisionsModel"

type DecisionCardProps = { decision: Decision; onAction: (d: Decision, action: DecisionAction) => void }

export function DecisionCard({ decision: d, onAction }: DecisionCardProps) {
  const target = d.incidentId === "INC-3112" && d.stage === "choose" ? `/incidents/${d.incidentId}/playbooks` : `/incidents/${d.incidentId}`
  return (
    <article className="flex flex-col gap-2 rounded-xl border bg-card p-3 text-card-foreground shadow-card">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted-foreground">{d.incidentId}</span>
        <SeverityPill severity={d.severity} />
      </div>
      <Link to={target} className="font-semibold text-foreground hover:underline">
        {d.title}
      </Link>
      <p className="text-[13px] text-muted-foreground">{d.account}</p>
      <div className="flex justify-between gap-2 text-[13px]">
        {d.cost === null ? (
          <b className="font-semibold">{d.effect}</b>
        ) : (
          <>
            <b className="font-semibold tabular-nums">{eur(d.cost)}</b>
            <span className="text-right font-semibold text-success-text">{d.effect}</span>
          </>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 text-[13px]">
        <PersonAvatar personId={d.ownerId} size="sm" />
        <span className="truncate text-muted-foreground">{d.footer}</span>
      </div>
      <DecisionActions decision={d} onAction={onAction} className="mt-1" />
    </article>
  )
}

export function DecisionActions({ decision: d, onAction, className }: DecisionCardProps & { className?: string }) {
  if (d.stage === "approval") {
    return (
      <div className={`flex gap-1.5 ${className ?? ""}`}>
        <Button size="sm" className="h-7 flex-1" onClick={() => onAction(d, "approve")} aria-label={`Approve ${d.title}`}>
          Approve
        </Button>
        <Button size="sm" variant="secondary" className="h-7" onClick={() => onAction(d, "decline")} aria-label={`Decline ${d.title}`}>
          Decline
        </Button>
      </div>
    )
  }
  if (d.stage === "ready") {
    return (
      <Button
        size="sm"
        variant="secondary"
        className={`h-7 ${className ?? ""}`}
        onClick={() => onAction(d, "start")}
        aria-label={`Start ${d.title}`}
      >
        Start
      </Button>
    )
  }
  return null
}
