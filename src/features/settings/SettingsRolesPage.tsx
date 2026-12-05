import { Fragment, useState } from "react"
import { Eye, X } from "lucide-react"

import { SectionCard } from "@/components/common/SectionCard"
import { StatusPill } from "@/components/common/StatusPill"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { people, permissions, roles } from "@/data/mock-data"
import { cn } from "@/lib/utils"
import { roleCards } from "./settingsModel"
import { SettingsHeader } from "./settingsUi"

const NONE = "none"

/** People holding a role, pending invites included. */
const memberCount = (roleName: string) => people.filter((p) => p.role === (roleCards[roleName]?.person ?? roleName)).length

function PermissionValue({ value, role }: { value: boolean | string; role: string }) {
  if (value === true) return <StatusPill tone="green" label="Yes" className="h-[22px]" />
  if (value === false)
    return (
      <span className="text-muted-foreground">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Not allowed for {role}</span>
      </span>
    )
  return <b className="font-semibold">{value}</b>
}

export function SettingsRolesPage() {
  const [preview, setPreview] = useState<string>(NONE)
  const previewIndex = roles.findIndex((r) => r.name === preview)
  const highlight = (i: number) => i === previewIndex && "bg-primary-soft/60"

  return (
    <>
      <title>{"Settings · Roles & access — Driftwatch"}</title>
      <SettingsHeader
        title="Roles & access"
        subtitle="What each role can do. Buttons someone can’t use say why, so nobody hits a dead end."
        action={
          <div className="flex items-center gap-2">
            {previewIndex >= 0 ? (
              <Button variant="ghost" size="sm" onClick={() => setPreview(NONE)}>
                <X aria-hidden="true" />
                Stop preview
              </Button>
            ) : null}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary">
                  <Eye aria-hidden="true" />
                  {previewIndex >= 0 ? `Previewing as ${preview}` : "Preview as a role"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="text-xs text-muted-foreground">Highlight what a role can do</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={preview} onValueChange={setPreview}>
                  {roles.map((r) => (
                    <DropdownMenuRadioItem key={r.name} value={r.name}>
                      {r.name}
                    </DropdownMenuRadioItem>
                  ))}
                  <DropdownMenuRadioItem value={NONE}>No preview</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        }
      />

      <section aria-label="Roles" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
        {roles.map((r, i) => {
          const n = memberCount(r.name)
          return (
            <article
              key={r.name}
              className={cn(
                "relative overflow-hidden rounded-xl border bg-card p-3.5 pt-[18px] shadow-card",
                i === previewIndex && "ring-2 ring-primary",
              )}
            >
              <span aria-hidden="true" className={cn("absolute inset-x-0 top-0 h-1", roleCards[r.name]?.strip ?? "bg-vivid-grey")} />
              <p className="font-semibold">{r.name}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">{r.text}</p>
              <p className="mt-2.5 text-[13px]">
                <b className="font-semibold">{n}</b> {n === 1 ? "person" : "people"}
              </p>
            </article>
          )
        })}
      </section>

      <SectionCard title="Permissions">
        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow>
              <TableHead>Can…</TableHead>
              {roles.map((r, i) => (
                <TableHead key={r.name} className={cn("text-center", highlight(i))}>
                  {r.name}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {permissions.map((group) => (
              <Fragment key={group.group}>
                <TableRow className="hover:bg-transparent">
                  <TableHead scope="colgroup" colSpan={roles.length + 1} className="h-9 bg-raised text-sm font-semibold text-foreground">
                    {group.group}
                  </TableHead>
                </TableRow>
                {group.rows.map((row) => (
                  <TableRow key={row.name}>
                    <TableHead scope="row" className="py-2 text-sm font-normal whitespace-normal text-foreground">
                      <p className="font-semibold">{row.name}</p>
                      <p className="text-[13px] text-muted-foreground">{row.detail}</p>
                    </TableHead>
                    {row.values.map((v, i) => (
                      <TableCell key={roles[i]?.name ?? i} className={cn("text-center", highlight(i))}>
                        <PermissionValue value={v} role={roles[i]?.name ?? ""} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </Fragment>
            ))}
          </TableBody>
        </Table>
      </SectionCard>
    </>
  )
}
