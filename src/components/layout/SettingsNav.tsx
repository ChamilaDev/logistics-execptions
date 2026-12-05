import { NavLink } from "react-router-dom"

import { settingsNav } from "@/components/layout/navigation"
import { currentUserId, personById } from "@/data/mock-data"
import { cn } from "@/lib/utils"

/** 232px settings navigation inside the panel (reference/SettingsNav.dc.html). */
export function SettingsNav({ className }: { className?: string }) {
  const me = personById(currentUserId)
  return (
    <nav aria-label="Settings" className={cn("flex w-full shrink-0 flex-col gap-0.5 lg:w-[232px]", className)}>
      <h2 className="px-3 pb-3">Settings</h2>
      {settingsNav.map((group, i) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <p className={cn("px-3 pb-1 text-xs font-semibold text-muted-foreground", i === 0 ? "pt-1" : "pt-3")}>
            {group.label}
          </p>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40",
                  isActive && "bg-primary-soft font-semibold text-primary-text hover:bg-primary-soft"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
      <div className="mt-4 rounded-lg bg-raised p-3">
        <p className="text-xs font-semibold">Your role: {me?.role ?? "Member"}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          You can change rules and alerts. Ask an Admin to change billing or remove people.
        </p>
      </div>
    </nav>
  )
}
