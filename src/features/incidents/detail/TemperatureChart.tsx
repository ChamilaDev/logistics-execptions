import { CartesianGrid, Line, LineChart, ReferenceArea, ReferenceLine, XAxis, YAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { incidentDetail } from "@/data/mock-data"

const { limit, points } = incidentDetail.temperature

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number)
  return h * 60 + m
}
const start = toMinutes(points[0].t)
const data = points.map((p) => ({ minute: toMinutes(p.t) - start, time: p.t, temp: p.v }))
const end = data[data.length - 1].minute
const fromMinute = (m: number) => {
  const total = start + m
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`
}

const config = {
  temp: { label: "Cargo temperature", color: "var(--primary)" },
} satisfies ChartConfig

/** Reefer temperature since 10:00 with the 2–8 °C safe band and the 8 °C limit. */
export function TemperatureChart() {
  return (
    <ChartContainer
      config={config}
      className="aspect-auto h-40 w-full"
      role="img"
      aria-label={`Cargo temperature from ${points[0].t} to ${points[points.length - 1].t}: steady near 5 °C, then rising from 13:47 to ${points[points.length - 1].v} °C, above the ${limit} °C limit.`}
    >
      <LineChart data={data} margin={{ top: 18, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <ReferenceArea y1={2} y2={limit} fill="var(--vivid-green)" fillOpacity={0.12} ifOverflow="extendDomain" />
        <ReferenceLine
          y={limit}
          stroke="var(--vivid-red)"
          strokeDasharray="4 4"
          label={{ value: `${limit} °C limit`, position: "insideBottomLeft", fill: "var(--muted-foreground)", fontSize: 11 }}
        />
        <XAxis
          dataKey="minute"
          type="number"
          domain={[0, end]}
          ticks={[0, 120, end]}
          tickFormatter={fromMinute}
          tickLine={false}
          axisLine={false}
          tickMargin={6}
        />
        <YAxis
          domain={[2, 10]}
          ticks={[2, 5, 8]}
          tickFormatter={(v: number) => `${v}°`}
          width={28}
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              labelFormatter={(_, payload) => payload[0]?.payload?.time ?? ""}
              formatter={(value) => (
                <span className="flex w-full justify-between gap-3">
                  <span className="text-muted-foreground">Temperature</span>
                  <span className="font-mono font-medium tabular-nums">{Number(value).toFixed(1)} °C</span>
                </span>
              )}
            />
          }
        />
        <Line dataKey="temp" type="monotone" stroke="var(--color-temp)" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} />
      </LineChart>
    </ChartContainer>
  )
}
