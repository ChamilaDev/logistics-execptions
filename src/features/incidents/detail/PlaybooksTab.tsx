import { useState } from "react"
import { Check } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import { eur, incidentDetail } from "@/data/mock-data"
import { toneFill, type Tone } from "@/lib/status"
import { cn } from "@/lib/utils"
import { DetailList } from "./DetailList"

type Playbook = (typeof incidentDetail.playbooks)[number]

const barTone: Record<string, Tone> = { A: "green", B: "orange", C: "red" }

export function PlaybooksTab() {
  const [chosen, setChosen] = useState<string | null>(null)

  const run = (p: Playbook) => {
    setChosen(p.key)
    if (p.approval !== "Not needed") {
      toast.success(`Approval requested from ${p.approval.split(" (")[0]}`, {
        description: `Playbook ${p.key} · ${eur(p.cost)} is above your €2,500 limit.`,
      })
    } else {
      toast.success(`Playbook ${p.key} started`, { description: p.title, action: { label: "Undo", onClick: () => setChosen(null) } })
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="max-w-3xl">
          <h2>Choose a recovery playbook</h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Measured against Velora Pharma’s commitment of 4 Dec, 06:00 and the 6-hour temperature allowance. Anything over €2,500 needs
            approval from an Operations Manager.
          </p>
        </div>
        <Button variant="secondary" onClick={() => toast("Driftwatch is looking for another option", { description: "Demo only." })}>
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          Ask Driftwatch for another option
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {incidentDetail.playbooks.map((p) => (
          <PlaybookCard key={p.key} playbook={p} recommended={p.key === "A"} chosen={chosen === p.key} onRun={() => run(p)} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ArrivalCard />
        <SimilarCard />
      </div>
    </div>
  )
}

type PlaybookCardProps = { playbook: Playbook; recommended: boolean; chosen: boolean; onRun: () => void }

function PlaybookCard({ playbook: p, recommended, chosen, onRun }: PlaybookCardProps) {
  const titleId = `playbook-${p.key}`
  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "flex flex-col rounded-xl bg-card text-card-foreground shadow-card",
        recommended ? "border-2 border-primary" : "border",
      )}
    >
      <div className="border-b px-[18px] py-4">
        <div className="flex items-center justify-between gap-2">
          <Chip variant={recommended ? "primary" : "default"}>Playbook {p.key}</Chip>
          <StatusPill tone={p.badge.tone} label={p.badge.label} />
        </div>
        <h3 id={titleId} className="mt-2.5">
          {p.title}
        </h3>
        <p className="mt-1 text-[13px] text-muted-foreground">{p.summary}</p>
      </div>
      <DetailList
        className="grid-cols-[1fr_auto] px-[18px] py-3.5"
        align="right"
        items={[
          { label: "Arrives", value: p.arrives, valueClassName: "font-semibold" },
          {
            label: "Against commitment",
            value: p.vsCommitment,
            valueClassName: cn("font-semibold", p.early ? "text-success-text" : "text-danger-text"),
          },
          { label: "Extra cost", value: eur(p.cost), valueClassName: "font-semibold" },
          { label: "Product risk", value: <StatusPill tone={p.risk.tone} label={p.risk.label} /> },
          { label: "Approval", value: p.approval },
        ]}
      />
      <ul className="flex list-disc flex-col gap-1 pr-[18px] pl-[34px] text-[13px] text-muted-foreground">
        {p.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="mt-auto px-[18px] py-4">
        <Button variant={recommended ? "primary" : "secondary"} className="w-full" onClick={onRun} disabled={chosen}>
          {chosen ? (
            <>
              <Check aria-hidden="true" />
              {p.approval === "Not needed" ? "Running" : "Approval requested"}
            </>
          ) : (
            p.action
          )}
        </Button>
      </div>
    </article>
  )
}

function ArrivalCard() {
  return (
    <section aria-labelledby="arrival-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
      <h3 id="arrival-title">Arrival vs. commitment</h3>
      <div className="mt-3 flex flex-col gap-2.5 text-[13px]">
        {incidentDetail.playbooks.map((p) => (
          <div key={p.key} className="grid grid-cols-[90px_1fr] items-center gap-2.5">
            <span>Playbook {p.key}</span>
            <div
              role="img"
              aria-label={`Playbook ${p.key} arrives ${p.arrives}, ${p.vsCommitment}`}
              className="relative h-6 rounded-[10px] bg-raised"
            >
              <span className={cn("absolute inset-y-0 left-0 rounded-[10px]", toneFill[barTone[p.key]])} style={{ width: `${p.progress}%` }} />
              <span aria-hidden="true" className="absolute inset-y-[-3px] left-[66%] w-0.5 rounded-full bg-foreground/70" />
            </div>
          </div>
        ))}
        <div className="grid grid-cols-[90px_1fr] gap-2.5">
          <span />
          <div className="relative flex justify-between text-muted-foreground">
            <span>Now 14:40</span>
            <span className="font-semibold text-foreground">Commitment 06:00 ↑ 66%</span>
            <span>10:00</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function SimilarCard() {
  return (
    <section aria-labelledby="similar-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
      <h3 id="similar-title">Similar past incidents</h3>
      <ul className="mt-2.5 flex flex-col gap-2.5 text-[13px]">
        {incidentDetail.similarPast.map((s) => (
          <li key={s.id} className="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
            <span>
              <b className="font-semibold">{s.id}</b>{" "}
              · {s.text}
            </span>
            <span className="text-muted-foreground">{s.result}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
