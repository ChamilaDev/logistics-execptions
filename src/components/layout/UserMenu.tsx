import { Link } from "react-router-dom"
import { CircleHelp, LogOut, Settings, User, Users } from "lucide-react"
import { toast } from "sonner"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { currentUserId, personById } from "@/data/mock-data"
import { signOut } from "@/lib/session"

export function UserMenu() {
  const me = personById(currentUserId)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu${me ? ` for ${me.name}` : ""}`}
        className="cursor-pointer rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/40"
      >
        <PersonAvatar personId={currentUserId} size="lg" tooltip={false} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        {me ? (
          <DropdownMenuLabel className="font-normal">
            <p className="font-semibold">{me.name}</p>
            <p className="truncate text-xs text-muted-foreground">{me.email}</p>
          </DropdownMenuLabel>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast("Profile editing is not part of the demo.")}>
          <User aria-hidden="true" /> Your profile
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/settings">
            <Settings aria-hidden="true" /> Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/settings/team">
            <Users aria-hidden="true" /> Team
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link to="/help">
            <CircleHelp aria-hidden="true" /> Help centre
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/login" onClick={signOut}>
            <LogOut aria-hidden="true" /> Sign out
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
