import { Outlet } from "react-router-dom"

import { SettingsNav } from "@/components/layout/SettingsNav"

/** SettingsNav + content (max 940px) inside the main panel. */
export function SettingsLayout() {
  return (
    <div className="flex flex-col gap-8 px-6 pt-6 pb-10 md:px-8 md:pt-7 lg:flex-row lg:items-start">
      <SettingsNav />
      <div className="flex min-w-0 max-w-[940px] flex-1 flex-col gap-6">
        <Outlet />
      </div>
    </div>
  )
}
