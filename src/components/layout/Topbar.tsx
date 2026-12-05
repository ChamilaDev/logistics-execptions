import { Link } from "react-router-dom"
import { CircleHelp, Menu } from "lucide-react"

import { BrandMark } from "@/components/layout/BrandLogo"
import { LiveClock } from "@/components/layout/LiveClock"
import { NotificationsPopover } from "@/components/layout/NotificationsPopover"
import { SearchCommand } from "@/components/layout/SearchCommand"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { UserMenu } from "@/components/layout/UserMenu"
import { WorkspaceSwitcher } from "@/components/layout/WorkspaceSwitcher"
import { Button } from "@/components/ui/button"

type TopbarProps = { onOpenNav: () => void }

/** 56px bar on bg-background (reference/Topbar.dc.html). */
export function Topbar({ onOpenNav }: TopbarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 bg-background px-3 md:gap-4 md:pr-4 md:pl-5">
      <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open navigation" onClick={onOpenNav}>
        <Menu className="size-[18px]" />
      </Button>
      <Link
        to="/"
        aria-label="Driftwatch home"
        className="flex shrink-0 items-center gap-2.5 rounded-md text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <BrandMark />
        <span className="hidden font-heading text-lg leading-6 font-semibold sm:inline">Driftwatch</span>
      </Link>
      <WorkspaceSwitcher className="hidden lg:inline-flex" />
      <div className="flex min-w-0 flex-[1_1_200px] justify-center">
        <SearchCommand />
      </div>
      <LiveClock className="hidden lg:inline-flex" />
      <div className="flex shrink-0 items-center gap-0.5">
        <ThemeToggle />
        <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
          <Link to="/help" aria-label="Help">
            <CircleHelp className="size-[18px]" />
          </Link>
        </Button>
        <NotificationsPopover />
      </div>
      <UserMenu />
    </header>
  )
}
