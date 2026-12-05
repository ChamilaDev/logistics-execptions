import { useMemo, useState } from "react"
import { CircleDot, MapPin, Search, SearchX, ShieldCheck } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { FilterMenu } from "@/components/common/FilterMenu"
import { PersonAvatar } from "@/components/common/PersonAvatar"
import { StatusPill } from "@/components/common/StatusPill"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { people, type Person } from "@/data/mock-data"
import { personStatus } from "./settingsModel"
import { SettingsHeader } from "./settingsUi"

const unique = (values: string[]) => [...new Set(values)].map((v) => ({ value: v, label: v }))
const roleOptions = unique(people.map((p) => p.role))
const teamOptions = unique(people.map((p) => p.team))
const statusOptions = (Object.keys(personStatus) as Person["status"][]).map((s) => ({ value: s, label: personStatus[s].label }))

const activeCount = people.filter((p) => p.status === "active").length
const invitedCount = people.filter((p) => p.status === "invited").length
const onShiftCount = people.filter((p) => p.status === "active" && p.team.startsWith("Disruption Desk")).length

export function SettingsTeamPage() {
  const [query, setQuery] = useState("")
  const [roles, setRoles] = useState<Set<string>>(new Set())
  const [teams, setTeams] = useState<Set<string>>(new Set())
  const [statuses, setStatuses] = useState<Set<string>>(new Set())

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return people.filter(
      (p) =>
        (!q || [p.name, p.email, p.team, p.role].some((v) => v.toLowerCase().includes(q))) &&
        (roles.size === 0 || roles.has(p.role)) &&
        (teams.size === 0 || teams.has(p.team)) &&
        (statuses.size === 0 || statuses.has(p.status)),
    )
  }, [query, roles, teams, statuses])

  const filtered = query !== "" || roles.size + teams.size + statuses.size > 0
  const clear = () => {
    setQuery("")
    setRoles(new Set())
    setTeams(new Set())
    setStatuses(new Set())
  }

  return (
    <>
      <title>{"Settings · Team — Driftwatch"}</title>
      <SettingsHeader
        title="Team"
        subtitle={`${activeCount} active · ${invitedCount} invited · ${onShiftCount} on the desk right now`}
        action={
          <Button onClick={() => toast("Invite people", { description: "Demo only: invitations need a server." })}>Invite people</Button>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-8 w-[260px] items-center gap-1.5 rounded-md border border-input bg-card px-2.5 text-muted-foreground shadow-xs focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search people"
            placeholder="Search people or teams"
            className="w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
        <FilterMenu label="Role" icon={ShieldCheck} options={roleOptions} value={roles} onChange={setRoles} />
        <FilterMenu label="Desk" icon={MapPin} options={teamOptions} value={teams} onChange={setTeams} />
        <FilterMenu label="Status" icon={CircleDot} options={statusOptions} value={statuses} onChange={setStatuses} />
        {filtered ? (
          <span className="ml-auto text-[13px] text-muted-foreground" aria-live="polite">
            {rows.length} of {people.length} people
          </span>
        ) : null}
      </div>

      {rows.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="Nobody matches"
          description="Try another name, role, desk or status."
          action={
            <Button variant="secondary" onClick={clear}>
              Clear filters
            </Button>
          }
        />
      ) : (
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Team</TableHead>
              <TableHead className="w-[120px] text-center">Status</TableHead>
              <TableHead className="text-center">Open incidents</TableHead>
              <TableHead className="text-center">Last seen</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((p) => {
              const s = personStatus[p.status]
              return (
                <TableRow key={p.id}>
                  <TableCell className="py-2">
                    <div className="flex items-center gap-2.5">
                      <PersonAvatar personId={p.id} tooltip={false} />
                      <div className="min-w-0">
                        <p className="flex items-center gap-1.5">
                          <b className="font-semibold">{p.name}</b>
                          {p.tag ? (
                            <Badge variant="brand" className="h-5">
                              {p.tag === "You" ? "(you)" : p.tag}
                            </Badge>
                          ) : null}
                        </p>
                        <p className="text-[13px] text-muted-foreground">{p.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="min-w-[110px] whitespace-normal">{p.role}</TableCell>
                  <TableCell className="min-w-[150px] whitespace-normal text-muted-foreground">{p.team}</TableCell>
                  <TableCell className="text-center">
                    <StatusPill tone={s.tone} label={s.label} className="w-full justify-center" />
                  </TableCell>
                  <TableCell className="text-center tabular-nums">{p.openIncidents}</TableCell>
                  <TableCell className="text-center text-muted-foreground">{p.lastSeen}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      )}
    </>
  )
}
