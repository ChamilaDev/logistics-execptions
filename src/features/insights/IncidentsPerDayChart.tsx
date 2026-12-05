import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

export type DayPoint = { day: number; date: string; value: number; storm: boolean }

const config = {
  earlier: { label: "Earlier", color: "var(--primary)" },
  storm: { label: "Storm Elin week", color: "var(--brand)" },
} satisfies ChartConfig

/** Daily incident counts; the Storm Elin days are drawn in the brand colour. */
export function IncidentsPerDayChart({ data }: { data: DayPoint[] }) {
  const peak = data.reduce((a, b) => (b.value > a.value ? b : a), data[0])
  const ticks =
    data.length > 7 ? [data[0].date, data[Math.floor((data.length - 1) / 2)].date, data[data.length - 1].date] : data.map((d) => d.date)
  return (
    <ChartContainer
      config={config}
      className="aspect-auto h-56 w-full"
      role="img"
      aria-label={`Incidents per day from ${data[0].date} to ${data[data.length - 1].date}: peak of ${peak.value} on ${peak.date}${data.some((d) => d.storm) ? ", during the Storm Elin week" : ""}.`}
    >
      <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }} barCategoryGap="12%">
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="date" ticks={ticks} interval={0} tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={28} tickLine={false} axisLine={false} allowDecimals={false} />
        <ChartTooltip
          cursor={{ fill: "var(--hover)" }}
          content={
            <ChartTooltipContent
              hideIndicator
              labelFormatter={(_, payload) => {
                const p = payload[0]?.payload as DayPoint | undefined
                return p ? `${p.date}${p.storm ? " · Storm Elin" : ""}` : ""
              }}
              formatter={(value) => (
                <span className="flex w-full justify-between gap-3">
                  <span className="text-muted-foreground">Incidents</span>
                  <span className="font-mono font-medium tabular-nums">{String(value)}</span>
                </span>
              )}
            />
          }
        />
        <Bar dataKey="value" radius={[3, 3, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.day} fill={d.storm ? "var(--color-storm)" : "var(--color-earlier)"} />
          ))}
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}
