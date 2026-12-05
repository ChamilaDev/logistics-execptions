import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Button } from "@/components/ui/button"
import { useTheme, type Theme } from "@/lib/theme"
import { cn } from "@/lib/utils"
import { CardsSection } from "./CardsSection"
import { ControlsSection } from "./ControlsSection"
import { PeopleSection } from "./PeopleSection"
import { PillSection } from "./PillSection"
import { TableSection } from "./TableSection"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { ToneSection } from "./ToneSection"

type Layout = "split" | "single"
const layouts = [
  { value: "split", label: "Light + dark" },
  { value: "single", label: "Current theme" },
] as const

function KitContent() {
  return (
    <div className="grid gap-4 @min-[1100px]:grid-cols-2">
      <ToneSection className="@min-[1100px]:col-span-2" />
      <PillSection />
      <ControlsSection />
      <CardsSection />
      <PeopleSection />
      <TableSection className="@min-[1100px]:col-span-2" />
    </div>
  )
}

/** Forces a theme for its subtree via the .light / .dark token scopes in index.css. */
function ThemePanel({ theme, label }: { theme: Theme; label?: string }) {
  return (
    <div className={cn(theme, "@container min-w-0 rounded-2xl bg-background p-4 text-foreground md:p-6")}>
      {label ? <p className="mb-3 font-heading text-sm font-semibold text-muted-foreground">{label}</p> : null}
      <KitContent />
    </div>
  )
}

export function KitPage() {
  const [layout, setLayout] = useState<Layout>("split")
  const { theme } = useTheme()

  return (
    <div className="min-h-svh bg-background">
      <title>Component kit — Driftwatch</title>
      <header className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-b bg-background/95 px-6 py-3 backdrop-blur">
        <Button asChild variant="ghost" size="icon" aria-label="Back to home">
          <Link to="/">
            <ArrowLeft className="size-[18px]" />
          </Link>
        </Button>
        <div className="mr-auto">
          <h1 className="text-xl leading-7">Component kit</h1>
          <p className="text-xs text-muted-foreground">src/components/common · every component, every tone</p>
        </div>
        <SegmentedControl aria-label="Layout" options={layouts} value={layout} onValueChange={setLayout} />
        <ThemeToggle />
      </header>

      <main className="p-4 md:p-6">
        {layout === "split" ? (
          <div className="grid gap-4 xl:grid-cols-2">
            <ThemePanel theme="light" label="Light" />
            <ThemePanel theme="dark" label="Dark" />
          </div>
        ) : (
          <ThemePanel theme={theme} />
        )}
      </main>
    </div>
  )
}
