import { useId, useState } from "react"
import { toast } from "sonner"

import { SectionCard } from "@/components/common/SectionCard"
import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { feeds, systems } from "@/data/mock-data"
import { readableTextClass } from "@/lib/color"
import { feedHealth } from "@/lib/status"
import { cn } from "@/lib/utils"
import { SettingsHeader } from "./settingsUi"

type System = (typeof systems)[number]

function SystemCard({ system }: { system: System }) {
  const [detail, setDetail] = useState(system.detail)
  const reconnect = system.action === "Reconnect"
  const run = () => {
    if (reconnect) {
      toast(`Reconnect ${system.name}`, { description: "Demo only: there’s no sign-in page to open." })
      return
    }
    setDetail(detail.replace(/(synced )?(\d+ min ago|just now)$/, "synced just now"))
    toast.success(`${system.name} synced`, { description: "Demo only: the sample data didn’t change." })
  }
  return (
    <article className="flex min-w-0 flex-col gap-2.5 rounded-xl border bg-card p-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <span
          aria-hidden="true"
          // Logo colour is per-system data (mock-data.ts), not a design token.
          style={{ backgroundColor: system.color }}
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-lg text-[11px] font-semibold",
            readableTextClass(system.color),
          )}
        >
          {system.abbr}
        </span>
        <StatusPill tone={system.state.tone} label={system.state.label} />
      </div>
      <div className="min-w-0">
        <p className="font-semibold">{system.name}</p>
        <p className="text-[13px] text-muted-foreground">{detail}</p>
      </div>
      <Button size="sm" variant={reconnect ? "primary" : "secondary"} className="self-start" onClick={run}>
        {system.action}
        <span className="sr-only"> {system.name}</span>
      </Button>
    </article>
  )
}

export function SettingsConnectionsPage() {
  const id = useId()
  return (
    <>
      <title>{"Settings · Connections — Driftwatch"}</title>
      <SettingsHeader
        title="Connections"
        subtitle="The feeds Driftwatch watches, and the systems it reads shipments and accounts from."
        action={
          <Button onClick={() => toast("Add connection", { description: "Demo only: new connections need a server." })}>
            Add connection
          </Button>
        }
      />

      <section aria-label="Systems" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {systems.map((s) => (
          <SystemCard key={s.name} system={s} />
        ))}
      </section>

      <SectionCard title="Carrier, terminal and sensor feeds">
        <Table className="min-w-[620px]">
          <TableHeader>
            <TableRow>
              <TableHead>Feed</TableHead>
              <TableHead className="text-center">Type</TableHead>
              <TableHead className="text-center">Updates</TableHead>
              <TableHead className="text-center">Last message</TableHead>
              <TableHead className="w-[130px] text-center">Health</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feeds.map((f) => {
              const h = feedHealth[f.health]
              return (
                <TableRow key={f.name}>
                  <TableCell>
                    <b className="font-semibold">{f.name}</b>
                    {f.kind ? <span className="text-[13px] text-muted-foreground"> · {f.kind}</span> : null}
                  </TableCell>
                  <TableCell className="text-center">{f.type}</TableCell>
                  <TableCell className="text-center">{f.updates}</TableCell>
                  <TableCell className={cn("text-center", f.health === "down" && "font-semibold text-danger-text")}>{f.last}</TableCell>
                  <TableCell className="text-center">
                    <StatusPill tone={h.tone} label={h.label} className="w-full justify-center" />
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </SectionCard>

      <section aria-labelledby={`${id}-dev`} className="flex flex-wrap items-center gap-4 rounded-xl border bg-card p-4 shadow-card md:p-5">
        <div className="min-w-0 flex-[1_1_360px]">
          <h3 id={`${id}-dev`}>Developer access</h3>
          <p className="mt-0.5 text-[13px] text-muted-foreground">Webhooks and API keys for pushing incidents into your own tools.</p>
        </div>
        <Button variant="secondary" onClick={() => toast("Manage keys", { description: "Demo only: API keys need a server." })}>
          Manage keys
        </Button>
      </section>
    </>
  )
}
