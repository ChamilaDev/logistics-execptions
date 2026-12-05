import type { Tone } from "@/lib/status"

/** Bar colour for 30-day on-time: green at 96% and above, orange below (as in the approved design). */
export const onTimeTone = (pct: number): Tone => (pct >= 96 ? "green" : "orange")

const countries: Record<string, string> = {
  CH: "Switzerland",
  PT: "Portugal",
  JP: "Japan",
  UK: "United Kingdom",
  NL: "Netherlands",
  DK: "Denmark",
  DE: "Germany",
  IT: "Italy",
  FR: "France",
}
/** "Basel, CH" → "Basel, Switzerland" */
export const longCity = (city: string) => city.replace(/, ([A-Z]{2})$/, (_, cc: string) => `, ${countries[cc] ?? cc}`)
