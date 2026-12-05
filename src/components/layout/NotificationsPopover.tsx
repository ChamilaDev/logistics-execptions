import { useState } from "react"
import { Link } from "react-router-dom"
import { Bell } from "lucide-react"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import { BrandMark } from "@/components/layout/BrandLogo"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { liveActivity } from "@/data/mock-data"
import { cn } from "@/lib/utils"

const notifications = liveActivity.slice(0, 4).map((item, index) => ({
  ...item,
  key: `${item.time}-${index}`,
  incidentId: /INC-\d+/.exec(item.text)?.[0] ?? null,
}))

export function NotificationsPopover() {
  const [open, setOpen] = useState(false)
  const [read, setRead] = useState<ReadonlySet<string>>(() => new Set())
  const unread = notifications.filter((n) => !read.has(n.key)).length

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        >
          <Bell className="size-[18px]" />
          {unread > 0 ? (
            <span
              aria-hidden="true"
              className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] leading-none font-bold text-white"
            >
              {unread}
            </span>
          ) : null}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[360px] p-0">
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h2 className="text-base leading-6">Notifications</h2>
          <Button
            variant="link"
            size="sm"
            disabled={unread === 0}
            onClick={() => setRead(new Set(notifications.map((n) => n.key)))}
          >
            Mark all as read
          </Button>
        </div>
        <ul className="max-h-[360px] overflow-y-auto py-1">
          {notifications.map((n) => {
            const isUnread = !read.has(n.key)
            const body = (
              <>
                {n.personId ? <PersonAvatar personId={n.personId} tooltip={false} /> : <BrandMark className="size-7" />}
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-5">
                    <span className="font-semibold">{n.who}</span> {n.text}
                  </span>
                  <span className="text-xs text-muted-foreground">Today · {n.time}</span>
                </span>
                {isUnread ? <span aria-label="Unread" className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" /> : null}
              </>
            )
            const itemClass = cn(
              "flex w-full items-start gap-3 px-4 py-2.5 text-left outline-none hover:bg-hover focus-visible:bg-hover",
              isUnread && "bg-primary-soft/40"
            )
            const markRead = () => {
              setRead((prev) => new Set(prev).add(n.key))
              setOpen(false)
            }
            return (
              <li key={n.key}>
                {n.incidentId ? (
                  <Link to={`/incidents/${n.incidentId}`} onClick={markRead} className={itemClass}>
                    {body}
                  </Link>
                ) : (
                  <button type="button" onClick={markRead} className={itemClass}>
                    {body}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </PopoverContent>
    </Popover>
  )
}
