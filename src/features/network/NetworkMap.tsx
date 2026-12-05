import { lanes } from "@/data/mock-data"
import { hubState, toneClasses, toneFill } from "@/lib/status"
import { cn } from "@/lib/utils"
import {
  MAP_INSET,
  hubMap,
  labelSide,
  type LabelSide,
  laneKey,
  mapHubs,
  mapX,
  mapY,
  shortName,
  strokeTone,
  VIEW_H,
  VIEW_W,
} from "./networkModel"

type NetworkMapProps = {
  zoom: number
  selectedHub: string | null
  selectedLane: string | null
  onSelectHub: (id: string) => void
}

const sideClass: Record<LabelSide, string> = {
  right: "top-0 left-2.5 -translate-y-1/2",
  left: "top-0 right-2.5 -translate-y-1/2",
  top: "bottom-2.5 left-0 -translate-x-1/2",
  bottom: "top-2.5 left-0 -translate-x-1/2",
}

const grid = [
  ...Array.from({ length: 9 }, (_, i) => `M0 ${(i + 1) * 10}H100`),
  ...Array.from({ length: 11 }, (_, i) => `M${(i + 1) * (100 / 12)} 0V100`),
].join("")

/**
 * Schematic of hubs and lanes. Grid, lanes and labels share one scaled layer so zoom keeps them aligned;
 * labels and dots are counter-scaled so they stay readable.
 */
export function NetworkMap({ zoom, selectedHub, selectedLane, onSelectHub }: NetworkMapProps) {
  const focus = selectedHub ? hubMap.get(selectedHub) : undefined
  const origin = focus && (focus.x > 0 || focus.y > 0) ? `${mapX(focus.x)}% ${mapY(focus.y)}%` : "50% 50%"

  return (
    <div
      className="absolute inset-0 transition-transform duration-300 ease-out motion-reduce:transition-none"
      style={{ transform: `scale(${zoom})`, transformOrigin: origin }}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
        <path d={grid} className="stroke-border" strokeWidth={1} opacity={0.7} vectorEffect="non-scaling-stroke" fill="none" />
      </svg>

      <div
        className="absolute"
        style={{ left: `${MAP_INSET.left}%`, right: `${MAP_INSET.right}%`, top: `${MAP_INSET.top}%`, bottom: `${MAP_INSET.bottom}%` }}
      >
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          role="img"
          aria-label="Map of European hubs and the lanes between them. Felixstowe and Rotterdam are congested; Antwerp and Gdańsk are slow; Valencia has no signal."
        >
          <g fill="none" strokeLinecap="round">
            {lanes.map((l) => {
              const a = hubMap.get(l.from)
              const b = hubMap.get(l.to)
              if (!a || !b) return null
              const active = selectedLane === laneKey(l)
              return (
                <path
                  key={laneKey(l)}
                  d={`M${a.x} ${a.y}L${b.x} ${b.y}`}
                  className={strokeTone[hubState[l.state].tone]}
                  strokeWidth={active ? 6 : 3}
                  strokeDasharray={l.dashed ? (l.state === "no_signal" ? "4 6" : "6 6") : undefined}
                  vectorEffect="non-scaling-stroke"
                />
              )
            })}
          </g>
        </svg>

        {mapHubs.map((h) => {
          const side = labelSide[h.id] ?? "right"
          const { tone, label } = hubState[h.state]
          const selected = selectedHub === h.id
          const hasIncidents = h.incidents > 0
          return (
            <div
              key={h.id}
              className="absolute size-0"
              style={{ left: `${(h.x / VIEW_W) * 100}%`, top: `${(h.y / VIEW_H) * 100}%`, transform: `scale(${1 / zoom})` }}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-[6px] -left-[6px] size-3 rounded-full border-2 border-panel",
                  hasIncidents ? toneFill[tone] : "bg-muted-foreground",
                )}
              />
              {hasIncidents ? (
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${h.name}: ${label}, ${h.incidents} open incidents`}
                  onClick={() => onSelectHub(h.id)}
                  className={cn(
                    "absolute cursor-pointer rounded-xl bg-panel shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    sideClass[side],
                    selected && "ring-[3px] ring-primary ring-offset-2 ring-offset-raised",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-6 items-center gap-1.5 rounded-xl px-2.5 text-xs font-medium whitespace-nowrap hover:brightness-95 dark:hover:brightness-125",
                      toneClasses[tone],
                    )}
                  >
                    {shortName(h)} · {h.incidents}
                  </span>
                </button>
              ) : (
                <span
                  className={cn(
                    "absolute inline-flex h-6 items-center rounded-full border bg-panel px-2.5 text-xs font-medium whitespace-nowrap text-foreground",
                    sideClass[side],
                  )}
                >
                  {shortName(h)}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
