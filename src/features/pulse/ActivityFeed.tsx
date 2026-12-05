import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { PersonAvatar } from "@/components/common/PersonAvatar"
import { SectionCard } from "@/components/common/SectionCard"
import { liveActivity } from "@/data/mock-data"
import { IncidentText } from "./IncidentText"

export function ActivityFeed() {
  return (
    <SectionCard
      title="Live activity"
      action={
        <Link to="/ledger" className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text hover:underline">
          Ledger <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      }
    >
      <ul className="flex flex-col gap-3 text-xs leading-4">
        {liveActivity.map((a) => (
          <li key={`${a.time}-${a.who}`} className="flex gap-2.5">
            {a.personId ? (
              <PersonAvatar personId={a.personId} size="sm" tooltip={false} />
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-semibold text-white"
              >
                DW
              </span>
            )}
            <p className="pt-1">
              <span className="font-semibold">{a.who}</span> <IncidentText text={a.text} />{" "}
              <span className="text-muted-foreground">
                · <time>{a.time}</time>
              </span>
            </p>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
