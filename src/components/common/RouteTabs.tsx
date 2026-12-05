import { NavLink } from "react-router-dom"

import { cn } from "@/lib/utils"

export type RouteTab = { to: string; label: string; count?: number; end?: boolean }

type RouteTabsProps = { tabs: readonly RouteTab[]; "aria-label": string; className?: string }

/** Underline tabs where each tab is a route (incident and account detail). */
export function RouteTabs({ tabs, className, "aria-label": ariaLabel }: RouteTabsProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("flex w-full items-end gap-6 overflow-x-auto border-b", className)}>
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            cn(
              "-mb-px inline-flex h-10 items-center gap-1.5 border-b-2 border-transparent px-0.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/40",
              isActive && "border-primary font-semibold text-primary-text hover:text-primary-text"
            )
          }
        >
          {tab.label}
          {tab.count !== undefined ? (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-raised px-1.5 text-[11px] font-semibold text-muted-foreground">
              {tab.count}
            </span>
          ) : null}
        </NavLink>
      ))}
    </nav>
  )
}
