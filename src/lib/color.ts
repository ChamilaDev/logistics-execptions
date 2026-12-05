/**
 * Pick readable text for a data-driven background colour (e.g. a person's avatar colour from mock data).
 * Returns which text token gives the higher WCAG contrast: white or `text-on-light`.
 */
const ON_LIGHT_LUMINANCE = 0.0155 // relative luminance of the --on-light token

function channel(value: number): number {
  const c = value / 255
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

export function relativeLuminance(color: string): number | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(color.trim())
  if (!match) return null
  const n = Number.parseInt(match[1], 16)
  return 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
}

export function readableTextClass(background: string): "text-white" | "text-on-light" {
  const l = relativeLuminance(background)
  if (l === null) return "text-white"
  const onWhite = 1.05 / (l + 0.05)
  const onDark = (l + 0.05) / (ON_LIGHT_LUMINANCE + 0.05)
  return onDark > onWhite ? "text-on-light" : "text-white"
}
