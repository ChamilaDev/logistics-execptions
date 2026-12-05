import { CartesianGrid, Line, LineChart, ReferenceDot, ReferenceLine, XAxis, YAxis } from "recharts"

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

type Point = { week: string; value: number }

const config = { value: { label: "On time", color: "var(--primary)" } } satisfies ChartConfig

/** Weekly on-time % with the contract target as a dashed line. */
export function OnTimeChart({ data, target }: { data: Point[]; target: number }) {
  const last = data[data.length - 1]
  const low = Math.min(...data.map((d) => d.value))
  const high = Math.max(...data.map((d) => d.value))
  const ticks = [data[0].week, data[Math.ceil((data.length - 1) / 2)]?.week, last.week]

  return (
    <ChartContainer
      config={config}
      className="aspect-auto h-56 w-full"
      role="img"
      aria-label={`On-time delivery by week: between ${low}% and ${high}% over ${data.length} weeks, ${last.value}% this week, against a ${target}% target.`}
    >
      <LineChart data={data} margin={{ top: 12, right: 28, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="week" ticks={ticks} interval={0} tickLine={false} axisLine={false} tickMargin={8} padding={{ left: 8, right: 8 }} />
        <YAxis
          domain={[94, 100]}
          ticks={[94, 97, 100]}
          tickFormatter={(v: number) => `${v}%`}
          width={40}
          tickLine={false}
          axisLine={false}
        />
        <ReferenceLine
          y={target}
          stroke="var(--vivid-green)"
          strokeDasharray="5 5"
          label={{ value: `Target ${target}%`, position: "insideBottomRight", fill: "var(--muted-foreground)", fontSize: 11 }}
        />
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              formatter={(value) => (
                <span className="flex w-full justify-between gap-3">
                  <span className="text-muted-foreground">On time</span>
                  <span className="font-mono font-medium tabular-nums">{Number(value).toFixed(1)}%</span>
                </span>
              )}
            />
          }
        />
        <Line dataKey="value" type="monotone" stroke="var(--color-value)" strokeWidth={3} dot={false} activeDot={{ r: 4 }} />
        <ReferenceDot x={last.week} y={last.value} r={5} fill="var(--color-value)" stroke="var(--card)" strokeWidth={2} />
      </LineChart>
    </ChartContainer>
  )
}
