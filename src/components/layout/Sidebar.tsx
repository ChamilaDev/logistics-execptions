import { useId, type ReactElement } from "react"
import { Link, useLocation, useMatch, useResolvedPath } from "react-router-dom"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import { bottomNav, mainNav, savedViews, type NavItem } from "@/components/layout/navigation"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { currentUserId, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"

type SidebarVariant = "full" | "rail"

type SidebarProps = {
  /** full = 248px with labels; rail = 64px icons only (1024–1279px). */
  variant: SidebarVariant
  /** Called after a link is followed (closes the mobile sheet). */
  onNavigate?: () => void
  className?: string
}

const itemBase =
  "flex items-center rounded-md text-sm font-medium text-sidebar-foreground transition-colors outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/40"
const itemActive = "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:bg-sidebar-accent"
const itemLayout: Record<SidebarVariant, string> = {
  full: "h-9 gap-2.5 px-2.5",
  rail: "size-10 justify-center",
}

/** Icon-only items get their name from aria-label and a tooltip. */
function RailTooltip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  )
}

function SidebarLink({ item, variant, onNavigate }: { item: NavItem; variant: SidebarVariant; onNavigate?: () => void }) {
  const Icon = item.icon
  const fullLabel = item.count !== undefined ? `${item.label}, ${item.count}` : item.label
  // Active state is computed here (not NavLink's className function) because Radix Slot,
  // used by TooltipTrigger asChild, can only merge string classNames.
  const resolved = useResolvedPath(item.to)
  const isActive = useMatch({ path: resolved.pathname, end: item.end ?? false }) !== null
  const link = (
    <Link
      to={item.to}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      aria-label={variant === "rail" ? fullLabel : undefined}
      className={cn(itemBase, itemLayout[variant], isActive && itemActive)}
    >
      <Icon className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
      {variant === "full" ? (
        <>
          <span className="truncate">{item.label}</span>
          {item.count !== undefined ? (
            <span className="ml-auto text-xs font-medium text-muted-foreground">{item.count}</span>
          ) : null}
        </>
      ) : null}
    </Link>
  )
  return variant === "rail" ? <RailTooltip label={fullLabel}>{link}</RailTooltip> : link
}

function SavedViews({ variant, onNavigate }: { variant: SidebarVariant; onNavigate?: () => void }) {
  const { pathname, search } = useLocation()
  const activeView = pathname === "/incidents" ? new URLSearchParams(search).get("view") : null
  const headingId = useId()

  return (
    <div className="flex flex-col gap-0.5" role="group" aria-labelledby={variant === "full" ? headingId : undefined} aria-label={variant === "rail" ? "Saved views" : undefined}>
      {variant === "full" ? (
        <p id={headingId} className="px-2.5 pb-1 text-xs font-semibold text-muted-foreground">
          Saved views
        </p>
      ) : null}
      {savedViews.map((v) => {
        const isActive = activeView === v.view
        const label = `${v.label}, ${v.count}`
        const link = (
          <Link
            key={v.view}
            to={`/incidents?view=${v.view}`}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            aria-label={variant === "rail" ? label : undefined}
            className={cn(itemBase, itemLayout[variant], isActive && itemActive)}
          >
            <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", v.dotClass, variant === "full" && "mx-[5px]")} />
            {variant === "full" ? (
              <>
                <span className="truncate">{v.label}</span>
                <span className="ml-auto text-xs font-medium text-muted-foreground">{v.count}</span>
              </>
            ) : null}
          </Link>
        )
        return variant === "rail" ? (
          <RailTooltip key={v.view} label={label}>
            {link}
          </RailTooltip>
        ) : (
          link
        )
      })}
    </div>
  )
}

function UserCard({ variant }: { variant: SidebarVariant }) {
  const me = personById(currentUserId)
  if (!me) return null
  if (variant === "rail") return <PersonAvatar personId={me.id} size="lg" className="mt-2" />
  return (
    <div className="mt-2 flex items-center gap-2.5 rounded-xl border bg-card p-2.5 shadow-card">
      <PersonAvatar personId={me.id} size="lg" tooltip={false} />
      <div className="min-w-0">
        <p className="truncate font-semibold">{me.name}</p>
        <p className="truncate text-xs text-muted-foreground">{me.role} · Rotterdam</p>
      </div>
    </div>
  )
}

/** Main navigation (reference/Sidebar.dc.html). */
export function Sidebar({ variant, onNavigate, className }: SidebarProps) {
  return (
    <nav
      aria-label="Main"
      className={cn(
        "flex shrink-0 flex-col gap-0.5 overflow-y-auto bg-sidebar pt-2 pb-4",
        variant === "full" ? "w-[248px] px-3" : "w-16 items-center px-2",
        className
      )}
    >
      {mainNav.map((item) => (
        <SidebarLink key={item.to} item={item} variant={variant} onNavigate={onNavigate} />
      ))}
      <div className={cn("my-3 h-px bg-sidebar-border", variant === "full" ? "mx-1" : "w-8")} />
      <SavedViews variant={variant} onNavigate={onNavigate} />
      <div className="min-h-6 flex-1" />
      {bottomNav.map((item) => (
        <SidebarLink key={item.to} item={item} variant={variant} onNavigate={onNavigate} />
      ))}
      <UserCard variant={variant} />
    </nav>
  )
}
