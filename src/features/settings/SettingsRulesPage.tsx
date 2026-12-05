import { useId, useState } from "react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { SectionCard } from "@/components/common/SectionCard"
import { SeverityPill } from "@/components/common/SeverityPill"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { detectionRules, spendingLimits } from "@/data/mock-data"
import { severity } from "@/lib/status"
import { cn } from "@/lib/utils"
import { SettingsHeader } from "./settingsUi"

type Rule = (typeof detectionRules)[number]
type RulePart = Rule["parts"][number]

/** One piece of a rule sentence: plain text, bold term, editable value chip or severity pill. */
function Part({ part }: { part: RulePart }) {
  if (typeof part === "string") return <>{part}</>
  if ("b" in part) return <b className="font-semibold">{part.b}</b>
  if ("chip" in part)
    return (
      <Chip variant="primary" className="h-[26px] align-middle text-sm">
        {part.chip}
      </Chip>
    )
  return <SeverityPill severity={part.sev} className="h-[26px] align-middle" />
}

/** Plain-text version of a rule, for the switch label and toasts. */
const ruleText = (rule: Rule) =>
  rule.parts.map((p) => (typeof p === "string" ? p : "b" in p ? p.b : "chip" in p ? p.chip : severity[p.sev].label)).join("")

function RuleCard({ rule, on, onToggle }: { rule: Rule; on: boolean; onToggle: (on: boolean) => void }) {
  const text = ruleText(rule)
  const meta = on ? (rule.on ? rule.meta : ["On · hasn’t fired yet"]) : ["Paused"]
  return (
    <article
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border bg-card px-[18px] py-4 shadow-card transition-opacity",
        !on && "opacity-70",
      )}
    >
      <p className="min-w-0 flex-[1_1_380px] text-[15px] leading-[30px]">
        {rule.parts.map((part, i) => (
          <Part key={i} part={part} />
        ))}
      </p>
      <div className="ml-auto flex items-center gap-4">
        <div className="text-right text-[13px] text-muted-foreground">
          {meta.map((m) => (
            <p key={m}>{m}</p>
          ))}
        </div>
        <Switch checked={on} onCheckedChange={onToggle} aria-label={`Rule: ${text}`} />
      </div>
    </article>
  )
}

export function SettingsRulesPage() {
  const id = useId()
  const [ruleOn, setRuleOn] = useState<Record<string, boolean>>(() => Object.fromEntries(detectionRules.map((r) => [r.id, r.on])))
  const [raises, setRaises] = useState({ keyAccount: true, value: true, sameLane: false })
  const [threshold, setThreshold] = useState("€50,000")

  const toggleRule = (rule: Rule, on: boolean) => {
    setRuleOn((s) => ({ ...s, [rule.id]: on }))
    toast(on ? "Rule turned on" : "Rule paused", { description: ruleText(rule) })
  }

  return (
    <>
      <title>{"Settings · Detection rules — Driftwatch"}</title>
      <SettingsHeader
        title="Detection rules"
        subtitle="When Driftwatch should open an incident by itself, and how serious it starts."
        action={
          <Button onClick={() => toast("New rule", { description: "Demo only: rules can’t be added in this sample workspace." })}>
            New rule
          </Button>
        }
      />

      <section aria-label="Rules" className="flex flex-col gap-2.5">
        {detectionRules.map((rule) => (
          <RuleCard key={rule.id} rule={rule} on={ruleOn[rule.id]} onToggle={(on) => toggleRule(rule, on)} />
        ))}
      </section>

      <SectionCard
        title="Severity raises"
        description="Driftwatch bumps severity one level when any of these is true."
        contentClassName="flex flex-col gap-3 text-sm"
      >
        <div className="flex items-center gap-2.5">
          <Checkbox
            id={`${id}-key`}
            checked={raises.keyAccount}
            onCheckedChange={(c) => setRaises((r) => ({ ...r, keyAccount: c === true }))}
          />
          <label htmlFor={`${id}-key`}>The account is a key account</label>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Checkbox id={`${id}-value`} checked={raises.value} onCheckedChange={(c) => setRaises((r) => ({ ...r, value: c === true }))} />
          <label htmlFor={`${id}-value`}>The goods are worth more than</label>
          <Input
            aria-label="Value threshold"
            value={threshold}
            onChange={(e) => setThreshold(e.target.value)}
            disabled={!raises.value}
            className="h-8 w-[120px]"
          />
        </div>
        <div className="flex items-center gap-2.5">
          <Checkbox
            id={`${id}-lane`}
            checked={raises.sameLane}
            onCheckedChange={(c) => setRaises((r) => ({ ...r, sameLane: c === true }))}
          />
          <label htmlFor={`${id}-lane`}>The same lane had an incident in the last 7 days</label>
        </div>
      </SectionCard>

      <SectionCard title="Spending limits" description="Recovery costs above a person’s limit go to Decisions for approval.">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Role</TableHead>
              <TableHead className="text-center">Can approve up to</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {spendingLimits.map((l) => (
              <TableRow key={l.role}>
                <TableCell>{l.role}</TableCell>
                <TableCell className="text-center tabular-nums">{l.limit}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SectionCard>
    </>
  )
}
