import { Moon, Sun } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useTheme } from "@/lib/theme"

/** Temporary placeholder until the AppShell and routes are built. */
function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <TooltipProvider delayDuration={300}>
      <main className="flex min-h-svh items-center justify-center p-8">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Driftwatch</CardTitle>
            <CardDescription>Project set up. Screens come next.</CardDescription>
          </CardHeader>
          <div className="flex gap-2">
            <Button onClick={() => toast.success("Toasts work")}>Show toast</Button>
            <Button
              variant="secondary"
              size="icon"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </Button>
          </div>
        </Card>
      </main>
      <Toaster />
    </TooltipProvider>
  )
}

export default App
