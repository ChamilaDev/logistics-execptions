import { Link } from "react-router-dom"
import { Check, ChevronDown, Plus, Settings } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { workspace } from "@/data/mock-data"
import { cn } from "@/lib/utils"

export function WorkspaceSwitcher({ className }: { className?: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className={cn("gap-1 text-muted-foreground hover:text-foreground", className)}>
          {workspace.name}
          <ChevronDown className="size-3.5" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground">Workspace</DropdownMenuLabel>
        <DropdownMenuItem className="gap-2.5">
          <span className="inline-flex size-7 items-center justify-center rounded-sm bg-brand text-[10px] font-bold text-white">
            {workspace.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-medium">{workspace.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{workspace.domain}</span>
          </span>
          <Check className="size-4 text-primary-text" aria-label="Current workspace" />
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/settings">
            <Settings aria-hidden="true" /> Workspace settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast("Creating workspaces is not part of the demo.")}>
          <Plus aria-hidden="true" /> Create workspace
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
