import { useOutletContext } from "react-router-dom"

import { accountContacts, accountDetail, accountMessages, incidents, type Account, type AccountExtraIncident } from "@/data/mock-data"

export type AccountOutletContext = { account: Account }

export function useAccount() {
  return useOutletContext<AccountOutletContext>()
}

/** Open incidents for an account: today's board plus any extra detail records, newest first. */
export function accountIncidents(accountId: string): (AccountExtraIncident & { onBoard: boolean })[] {
  const board = incidents
    .filter((i) => i.accountId === accountId && i.status !== "resolved")
    .map((i) => ({
      id: i.id,
      title: i.title,
      shipmentId: i.shipmentId,
      severity: i.severity,
      status: i.status,
      ownerId: i.ownerId,
      onBoard: true,
    }))
  const extra = (accountDetail[accountId]?.extraIncidents ?? [])
    .filter((e) => !board.some((b) => b.id === e.id))
    .map((e) => ({ ...e, onBoard: false }))
  return [...board, ...extra]
}

export const contactCount = (accountId: string) => (accountContacts[accountId]?.length ?? 0) + (accountMessages[accountId]?.length ?? 0)
