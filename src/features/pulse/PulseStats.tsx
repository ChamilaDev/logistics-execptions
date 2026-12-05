import { StatCard } from "@/components/common/StatCard"
import { eur, incidentTotals } from "@/data/mock-data"

type PulseStatsProps = { needsOwner: number; criticalWithoutOwner: number }

export function PulseStats({ needsOwner, criticalWithoutOwner }: PulseStatsProps) {
  const t = incidentTotals
  const budgetPct = Math.round((t.spendThisWeek / t.weeklyBudget) * 100)
  return (
    <section aria-label="Key numbers" className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
      <StatCard label="Open incidents" value={t.open} hint={`+${t.since0800} since 08:00`} hintTone="danger" />
      <StatCard
        label="Needs an owner"
        value={needsOwner}
        valueTone={needsOwner > 0 ? "danger" : "default"}
        hint={criticalWithoutOwner > 0 ? `${criticalWithoutOwner} critical` : "All critical incidents owned"}
      />
      <StatCard label="Breach risk · next 12 h" value={t.breachRisk12h} hint={`€${Math.round(t.breachRiskValue / 1000)}k of goods affected`} />
      <StatCard label="Accounts affected" value={t.accountsAffected} hint={`${t.keyAccountsAffected} key accounts`} />
      <StatCard label="Recovery spend · this week" value={eur(t.spendThisWeek)} hint={`${budgetPct}% of weekly budget`} />
    </section>
  )
}
