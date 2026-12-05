import { currentUserId, decisionStageCounts, decisions, personById, type Decision } from "@/data/mock-data"
import type { DecisionStage } from "@/lib/status"

export const stages: DecisionStage[] = ["choose", "approval", "ready", "running", "done"]

const me = personById(currentUserId)
export const myFirstName = me?.name.split(" ")[0] ?? "you"

/** Owned by me, or waiting on my approval. */
export const isMine = (d: Decision) => d.ownerId === currentUserId || d.footer.startsWith(`Waiting on ${myFirstName}`)

export const waitingOnMe = (d: Decision) => d.stage === "approval" && d.footer.startsWith(`Waiting on ${myFirstName}`)

/**
 * Column totals: the board holds a sample of cards, so start from the real totals
 * and adjust by how many sample cards have moved in or out of each column.
 */
export function stageCounts(current: Decision[]): Record<DecisionStage, number> {
  const initial = (s: DecisionStage) => decisions.filter((d) => d.stage === s).length
  const now = (s: DecisionStage) => current.filter((d) => d.stage === s).length
  return Object.fromEntries(stages.map((s) => [s, decisionStageCounts[s] + now(s) - initial(s)])) as Record<DecisionStage, number>
}

export type DecisionAction = "approve" | "decline" | "start"

/** What each action does to a card. */
export function applyAction(d: Decision, action: DecisionAction): Decision {
  switch (action) {
    case "approve":
      return { ...d, stage: "ready", footer: `Approved by ${myFirstName}` }
    case "decline":
      return { ...d, stage: "choose", cost: null, effect: "Declined · choose again", footer: `Declined by ${myFirstName}` }
    case "start":
      return { ...d, stage: "running", effect: "Running 0 h", footer: "Started just now" }
  }
}
