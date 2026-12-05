import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronDown, Minus, Plus, RotateCcw, Search, X } from "lucide-react"

import { Chip } from "@/components/common/Chip"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { SeverityPill } from "@/components/common/SeverityPill"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import { lanes, workspace } from "@/data/mock-data"
import { hubState, toneFill, type HubState } from "@/lib/status"
import { cn } from "@/lib/utils"
import { NetworkMap } from "./NetworkMap"
import { hubBriefs, hubIncidents, hubMap, hubSubtitle, laneKey, laneLabel, mapHubs, watchedHubs } from "./networkModel"

const views = [
  { value: "hubs", label: "Hubs" },
  { value: "lanes", label: "Lanes" },
  { value: "vessels", label: "Vessels" },
] as const
type View = (typeof views)[number]["value"]

const ZOOM_MIN = 1
const ZOOM_MAX = 2.5
const ZOOM_STEP = 0.25
const legend: HubState[] = ["flowing", "slow", "congested", "no_signal"]

export function NetworkPage() {
  const [view, setView] = useState<View>("hubs")
  const [query, setQuery] = useState("")
  const [selectedHub, setSelectedHub] = useState<string | null>("rotterdam")
  const [selectedLane, setSelectedLane] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [listOpen, setListOpen] = useState(true)

  const q = query.trim().toLowerCase()
  const hubList = useMemo(
    () => (q ? mapHubs.filter((h) => h.name.toLowerCase().includes(q) || hubSubtitle(h).toLowerCase().includes(q)) : watchedHubs),
    [q],
  )
  const laneList = useMemo(() => lanes.filter((l) => !q || laneLabel(l).toLowerCase().includes(q)), [q])

  return (
    <Page title="Network" bare className="relative h-full min-h-[640px] overflow-hidden bg-raised">
      <h1 className="sr-only">Network</h1>
      <NetworkMap zoom={zoom} selectedHub={selectedHub} selectedLane={selectedLane} onSelectHub={setSelectedHub} />

      <section
        aria-labelledby="network-title"
        className="absolute top-5 left-5 flex max-h-[calc(100%-120px)] w-[300px] flex-col gap-3 rounded-xl border bg-card p-4 shadow-overlay xl:w-[320px]"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="network-title">Network</h2>
          <div className="flex items-center gap-1">
            <Chip>{workspace.hubs} hubs</Chip>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={listOpen ? "Collapse hub list" : "Expand hub list"}
              aria-expanded={listOpen}
              aria-controls="network-list"
              onClick={() => setListOpen((o) => !o)}
            >
              <ChevronDown aria-hidden="true" className={cn("transition-transform", !listOpen && "-rotate-90")} />
            </Button>
          </div>
        </div>
        <div id="network-list" hidden={!listOpen} className="contents">
          <SegmentedControl aria-label="Show" options={views} value={view} onValueChange={setView} className="self-start" />
          <label className="flex h-8 items-center gap-1.5 rounded-md border border-input bg-card px-2.5 text-muted-foreground focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
            <Search className="size-3.5 shrink-0" aria-hidden="true" />
            <input
              type="search"
              aria-label="Find a hub or lane"
              placeholder="Find a hub or lane"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </label>

          <div className="-mx-1 min-h-0 overflow-y-auto px-1">
            {view === "hubs" ? (
              <ul aria-label="Hubs">
                {hubList.map((h) => {
                  const { tone, label } = hubState[h.state]
                  const selected = selectedHub === h.id
                  return (
                    <li key={h.id} className="border-b last:border-b-0">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedHub(h.id)}
                        className={cn(
                          "-mx-1.5 my-0.5 flex w-[calc(100%+12px)] items-center justify-between gap-3 rounded-md px-1.5 py-2 text-left outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
                          selected && "bg-primary-soft hover:bg-primary-soft",
                        )}
                      >
                        <span className="min-w-0">
                          <b className="block font-semibold">{h.name}</b>
                          <span className="block text-[13px] text-muted-foreground">{hubSubtitle(h) || label}</span>
                        </span>
                        <StatusPill tone={tone} label={label} />
                      </button>
                    </li>
                  )
                })}
                {hubList.length === 0 ? <li className="py-3 text-[13px] text-muted-foreground">No hubs match “{query}”.</li> : null}
              </ul>
            ) : null}

            {view === "lanes" ? (
              <ul aria-label="Lanes">
                {laneList.map((l) => {
                  const { tone, label } = hubState[l.state]
                  const key = laneKey(l)
                  const selected = selectedLane === key
                  return (
                    <li key={key} className="border-b last:border-b-0">
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setSelectedLane(selected ? null : key)
                          const from = hubMap.get(l.from)
                          if (from && from.incidents > 0) setSelectedHub(from.id)
                        }}
                        className={cn(
                          "-mx-1.5 my-0.5 flex w-[calc(100%+12px)] items-center justify-between gap-3 rounded-md px-1.5 py-2 text-left outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
                          selected && "bg-primary-soft hover:bg-primary-soft",
                        )}
                      >
                        <span className="min-w-0">
                          <b className="block font-semibold">{laneLabel(l)}</b>
                          {l.dashed ? <span className="block text-[13px] text-muted-foreground">Flagged</span> : null}
                        </span>
                        <StatusPill tone={tone} label={label} />
                      </button>
                    </li>
                  )
                })}
                {laneList.length === 0 ? <li className="py-3 text-[13px] text-muted-foreground">No lanes match “{query}”.</li> : null}
              </ul>
            ) : null}

            {view === "vessels" ? (
              <p className="py-2 text-[13px] text-muted-foreground">
                Vessel positions appear when the AIS feed is connected. 38 vessels are inbound from Asia; next arrival MV Orient Pearl, 4
                Dec.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {selectedHub ? <HubDetails hubId={selectedHub} onClose={() => setSelectedHub(null)} /> : null}

      <div className="absolute bottom-5 left-5 flex max-w-[calc(100%-120px)] flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border bg-card px-3.5 py-2.5 text-[13px] shadow-overlay">
        {legend.map((s) => (
          <span key={s} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cn("size-2 rounded-full", toneFill[hubState[s].tone])} />
            {hubState[s].label}
          </span>
        ))}
        <span className="flex items-center gap-1.5">
          <svg aria-hidden="true" width="18" height="4" className="stroke-muted-foreground">
            <path d="M1 2H17" strokeWidth="2" strokeDasharray="4 3" />
          </svg>
          Flagged lane
        </span>
        <span className="text-muted-foreground">Asia inbound: 38 vessels · next arrival MV Orient Pearl, 4 Dec</span>
      </div>

      <div role="group" aria-label="Zoom" className="absolute right-5 bottom-5 flex flex-col gap-1">
        <Button
          variant="secondary"
          size="icon"
          aria-label="Zoom in"
          disabled={zoom >= ZOOM_MAX}
          onClick={() => setZoom((z) => Math.min(ZOOM_MAX, z + ZOOM_STEP))}
          className="bg-panel"
        >
          <Plus aria-hidden="true" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          aria-label="Zoom out"
          disabled={zoom <= ZOOM_MIN}
          onClick={() => setZoom((z) => Math.max(ZOOM_MIN, z - ZOOM_STEP))}
          className="bg-panel"
        >
          <Minus aria-hidden="true" />
        </Button>
        {zoom !== 1 ? (
          <Button variant="secondary" size="icon" aria-label="Reset zoom" onClick={() => setZoom(1)} className="bg-panel">
            <RotateCcw aria-hidden="true" />
          </Button>
        ) : null}
        <span className="sr-only" aria-live="polite">
          Zoom {Math.round(zoom * 100)}%
        </span>
      </div>
    </Page>
  )
}

function HubDetails({ hubId, onClose }: { hubId: string; onClose: () => void }) {
  const hub = hubMap.get(hubId)
  if (!hub) return null
  const list = hubIncidents(hub.id)
  const brief = hubBriefs[hub.id]
  const { tone, label } = hubState[hub.state]

  return (
    <section
      aria-labelledby="hub-title"
      className="absolute top-5 right-5 flex max-h-[calc(100%-120px)] w-[340px] flex-col gap-3 overflow-y-auto rounded-xl border bg-card p-4 shadow-overlay"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 id="hub-title">{hub.name}</h3>
          {hub.operators ? (
            <p className="text-[13px] text-muted-foreground">{hub.operators}</p>
          ) : (
            <StatusPill tone={tone} label={label} className="mt-1" />
          )}
        </div>
        <Button variant="ghost" size="icon-sm" aria-label="Close hub details" onClick={onClose}>
          <X aria-hidden="true" />
        </Button>
      </div>
      <dl className="grid grid-cols-3 gap-2">
        <Stat label="On site" value={hub.onSite?.toLocaleString("en-GB") ?? "—"} />
        <Stat label="Incidents" value={String(hub.incidents)} valueClassName={hub.incidents > 0 ? "text-danger-text" : undefined} />
        <Stat label="Dwell" value={hub.dwell || "—"} />
      </dl>
      {brief ? (
        <p className="text-[13px]">
          <b className="font-semibold">{brief.lead}</b> {brief.text}
        </p>
      ) : hub.note ? (
        <p className="text-[13px]">{hub.note}</p>
      ) : null}
      {list.length > 0 ? (
        <ul aria-label={`Open incidents at ${hub.name}`} className="flex flex-col gap-2 text-[13px]">
          {list.map((i) => (
            <li key={i.id} className="flex items-center justify-between gap-2">
              <Link to={`/incidents/${i.id}`} className="truncate text-primary-text hover:underline">
                {i.id} · {i.title.toLowerCase()}
              </Link>
              <SeverityPill severity={i.severity} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-muted-foreground">No open incidents at this hub.</p>
      )}
      <Button asChild>
        <Link to="/incidents">Open hub incidents</Link>
      </Button>
    </section>
  )
}

function Stat({ label, value, valueClassName }: { label: string; value: string; valueClassName?: string }) {
  return (
    <div className="rounded-lg bg-raised px-2.5 py-2">
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className={cn("font-semibold", valueClassName)}>{value}</dd>
    </div>
  )
}
