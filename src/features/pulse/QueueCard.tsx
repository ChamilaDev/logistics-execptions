import { Chip } from "@/components/common/Chip"
import { SectionCard } from "@/components/common/SectionCard"
import { currentUserId, myQueue, personById } from "@/data/mock-data"
import { toneFill } from "@/lib/status"
import { cn } from "@/lib/utils"
import { IncidentText } from "./IncidentText"

export function QueueCard() {
  const open = personById(currentUserId)?.openIncidents ?? myQueue.length
  return (
    <SectionCard
      title="Your queue"
      action={
        <Chip variant="primary" aria-label={`${open} open incidents assigned to you`}>
          {open}
        </Chip>
      }
    >
      <ul className="flex flex-col gap-2.5">
        {myQueue.map((item) => (
          <li key={item.title} className="flex items-start gap-2.5">
            <span aria-hidden="true" className={cn("mt-1.5 size-2 shrink-0 rounded-full", toneFill[item.tone])} />
            <div className="min-w-0">
              <p className="font-semibold">
                <IncidentText text={item.title} />
              </p>
              <p className="text-xs text-muted-foreground">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  )
}
