import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Building2, Package, Plus, Search, TriangleAlert } from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { accountById, accounts, incidents, shipments } from "@/data/mock-data"
import { bottomNav, mainNav } from "@/components/layout/navigation"
import { cn } from "@/lib/utils"

/** Pill search in the Topbar; opens a command palette (also on Ctrl/⌘ K). */
export function SearchCommand({ className }: { className?: string }) {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const go = (to: string) => {
    setOpen(false)
    navigate(to)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search incidents, shipments, accounts"
        aria-keyshortcuts="Control+K"
        className={cn(
          "flex h-9 w-full max-w-[520px] min-w-0 cursor-pointer items-center gap-2 rounded-full border bg-panel px-3 text-sm text-muted-foreground transition-colors outline-none hover:border-input focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary-soft",
          className
        )}
      >
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate text-left">Search incidents, shipments, accounts</span>
        <kbd className="hidden shrink-0 rounded-md border px-1.5 font-sans text-xs sm:inline">Ctrl K</kbd>
      </button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Search Driftwatch"
        description="Find an incident, shipment, account or page"
        className="top-[15%] translate-y-0 sm:max-w-xl"
      >
        <CommandInput placeholder="Search incidents, shipments, accounts…" />
        <CommandList className="max-h-[420px]">
          <CommandEmpty>No matches.</CommandEmpty>
          <CommandGroup heading="Incidents">
            {incidents.map((i) => (
              <CommandItem
                key={i.id}
                value={`${i.id} ${i.title} ${accountById(i.accountId).name} ${i.location}`}
                onSelect={() => go(`/incidents/${i.id}`)}
              >
                <TriangleAlert aria-hidden="true" />
                <span className="font-mono text-[12.5px] text-muted-foreground">{i.id}</span>
                <span className="truncate">{i.title}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{accountById(i.accountId).name}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Shipments">
            {shipments.map((s) => (
              <CommandItem
                key={s.id}
                value={`${s.id} ${s.equipment} ${s.lane} ${s.carrier}`}
                onSelect={() => go(`/shipments?q=${encodeURIComponent(s.id)}`)}
              >
                <Package aria-hidden="true" />
                <span className="font-mono text-[12.5px] text-muted-foreground">{s.id}</span>
                <span className="truncate">{s.lane}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{s.equipment}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Accounts">
            {accounts.map((a) => (
              <CommandItem key={a.id} value={`${a.name} ${a.sector} ${a.city}`} onSelect={() => go(`/accounts/${a.id}`)}>
                <Building2 aria-hidden="true" />
                <span className="truncate">{a.name}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">
                  {a.sector} · {a.city}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem value="New incident log" onSelect={() => go(`${window.location.pathname}?new=1`)}>
              <Plus aria-hidden="true" />
              New incident
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Go to">
            {[...mainNav, ...bottomNav].map((item) => (
              <CommandItem key={item.to} value={`Go to ${item.label}`} onSelect={() => go(item.to)}>
                <item.icon aria-hidden="true" />
                {item.label}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}
