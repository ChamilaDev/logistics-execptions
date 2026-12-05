import { useState } from "react"
import { toast } from "sonner"

import type { Person } from "@/data/mock-data"
import type { Tone } from "@/lib/status"

/** Local form state with a saved baseline: Save makes the current values the baseline, Discard restores it. */
export function useSettingsForm<T>(initial: T, what: string) {
  const [saved, setSaved] = useState(initial)
  const [values, setValues] = useState(initial)
  const dirty = JSON.stringify(saved) !== JSON.stringify(values)

  const set = <K extends keyof T>(key: K, value: T[K]) => setValues((v) => ({ ...v, [key]: value }))
  const save = () => {
    setSaved(values)
    toast.success(dirty ? `${what} saved` : "Nothing to save", {
      description: dirty ? "Demo only: kept in this tab until you reload." : "You haven’t changed anything yet.",
    })
  }
  const discard = () => {
    setValues(saved)
    toast(dirty ? "Changes discarded" : "Nothing to discard", {
      description: dirty ? `${what} are back to the last saved version.` : "You haven’t changed anything yet.",
    })
  }
  return { values, set, setValues, dirty, save, discard }
}

export const personStatus: Record<Person["status"], { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "green" },
  off_shift: { label: "Off shift", tone: "orange" },
  invited: { label: "Invited", tone: "grey" },
}

/** Role cards on Roles & access. `person` is the role name used on people in mock data. */
export const roleCards: Record<string, { person: string; strip: string }> = {
  Admin: { person: "Admin", strip: "bg-foreground" },
  "Ops Manager": { person: "Operations Manager", strip: "bg-vivid-purple" },
  "Disruption Lead": { person: "Disruption Lead", strip: "bg-primary" },
  Coordinator: { person: "Coordinator", strip: "bg-vivid-green" },
  "Account Manager": { person: "Account Manager", strip: "bg-vivid-orange" },
}

export const timeZones = [
  { value: "Europe/Amsterdam", label: "Central European Time — Amsterdam", now: "14:20" },
  { value: "Europe/London", label: "Greenwich Mean Time — London", now: "13:20" },
  { value: "Asia/Singapore", label: "Singapore Time — Singapore", now: "21:20" },
  { value: "America/New_York", label: "Eastern Time — New York", now: "08:20" },
] as const

export const currencies = [
  { value: "EUR", label: "EUR — Euro" },
  { value: "GBP", label: "GBP — Pound sterling" },
  { value: "USD", label: "USD — US dollar" },
] as const

export const unitSystems = [
  { value: "metric", label: "Metric · kg, km, °C" },
  { value: "imperial", label: "Imperial · lb, mi, °F" },
] as const

export const weekStarts = [
  { value: "monday", label: "Monday" },
  { value: "sunday", label: "Sunday" },
] as const

export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const

export const digestOptions = [
  { value: "off", label: "Off" },
  { value: "hourly", label: "Hourly" },
  { value: "twice", label: "Twice a day" },
  { value: "daily", label: "Daily" },
] as const
export type Digest = (typeof digestOptions)[number]["value"]

export const messageChannels = [
  { value: "email", label: "Email" },
  { value: "portal", label: "Customer portal" },
  { value: "both", label: "Email and portal" },
] as const

export const messageTemplates = [
  { value: "delay-recovery", label: "Delay with recovery plan" },
  { value: "delay-only", label: "Delay, plan to follow" },
  { value: "resolved", label: "Resolved" },
] as const
