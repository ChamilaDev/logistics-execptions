import { useEffect, useRef, useState } from "react"
import { Outlet, useLocation } from "react-router-dom"

import { Sidebar } from "@/components/layout/Sidebar"
import { Topbar } from "@/components/layout/Topbar"
import { NewIncidentSheet } from "@/features/incidents/new/NewIncidentSheet"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"

/**
 * Topbar (56px) + Sidebar on bg-background, and the main panel that scrolls on its own.
 * Sidebar: 248px from 1280px, 64px icon rail from 768px, a Sheet below 768px.
 */
export function AppShell() {
  const [navOpen, setNavOpen] = useState(false)
  const mainRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  // The panel scrolls, not the window: reset it on page change.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-background">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-card px-3 py-2 font-medium shadow-overlay focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <Topbar onOpenNav={() => setNavOpen(true)} />
      <div className="flex min-h-0 flex-1">
        <Sidebar variant="rail" className="hidden md:flex xl:hidden" />
        <Sidebar variant="full" className="hidden xl:flex" />
        <main
          id="main"
          ref={mainRef}
          tabIndex={-1}
          className="relative min-w-0 flex-1 overflow-y-auto bg-panel shadow-xs outline-none md:rounded-tl-2xl"
        >
          <Outlet />
        </main>
      </div>

      <NewIncidentSheet />

      <Sheet open={navOpen} onOpenChange={setNavOpen}>
        <SheetContent side="left" className="w-[272px] gap-0 bg-sidebar p-0 sm:max-w-[272px]">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <SheetDescription className="sr-only">Main navigation for Driftwatch</SheetDescription>
          <Sidebar variant="full" onNavigate={() => setNavOpen(false)} className="h-full w-full pt-14" />
        </SheetContent>
      </Sheet>
    </div>
  )
}
