import { Link } from "react-router-dom"
import { Sparkles } from "lucide-react"
import { toast } from "sonner"

import { Chip } from "@/components/common/Chip"
import { Button } from "@/components/ui/button"
import { briefing } from "@/data/mock-data"

const HIGHLIGHT = "6 of today’s 27 incidents"

/** Brand-soft AI summary at the top of Pulse. */
export function BriefingCard() {
  const [before, after] = briefing.includes(HIGHLIGHT) ? briefing.split(HIGHLIGHT) : [briefing, null]

  return (
    <section
      aria-labelledby="briefing-title"
      className="flex flex-wrap items-start gap-5 rounded-xl bg-brand-soft px-6 py-5"
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-brand text-white">
        <Sparkles className="size-[22px]" strokeWidth={2} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-[1_1_420px]">
        <div className="flex flex-wrap items-center gap-2">
          <h3 id="briefing-title">Afternoon briefing</h3>
          <Chip className="bg-card">Updated 2 min ago</Chip>
        </div>
        <p className="mt-1.5 max-w-[860px]">
          {before}
          {after !== null ? (
            <>
              <strong className="font-semibold">{HIGHLIGHT}</strong>
              {after}
            </>
          ) : null}
        </p>
        <div className="mt-3.5 flex flex-wrap gap-2">
          <Button asChild>
            <Link to="/incidents?view=storm-elin">Review 6 storm incidents</Link>
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.success("Drafts ready for 3 accounts", { description: "Demo only: nothing was sent." })}
          >
            Draft account updates
          </Button>
        </div>
      </div>
    </section>
  )
}
