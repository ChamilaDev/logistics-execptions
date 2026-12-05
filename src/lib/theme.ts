import { useCallback, useSyncExternalStore } from "react"

/**
 * Light/dark theme for Driftwatch.
 * - Sets/removes the `.dark` class on <html>.
 * - Remembers an explicit choice in localStorage.
 * - With no saved choice, follows the system preference (and keeps following it).
 */
export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "driftwatch-theme"
const DARK_QUERY = "(prefers-color-scheme: dark)"

const listeners = new Set<() => void>()

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return value === "light" || value === "dark" ? value : null
  } catch {
    return null
  }
}

function systemTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light"
}

/** The theme that should be showing right now. */
export function getTheme(): Theme {
  if (typeof window === "undefined") return "light"
  return readStoredTheme() ?? systemTheme()
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}

function notify(): void {
  applyTheme(getTheme())
  listeners.forEach((listener) => listener())
}

/** Save an explicit choice and apply it. */
export function setTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage unavailable (private mode): still apply for this session.
  }
  notify()
}

export function toggleTheme(): void {
  setTheme(getTheme() === "dark" ? "light" : "dark")
}

/** Forget the explicit choice and go back to the system preference. */
export function clearTheme(): void {
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY)
  } catch {
    // ignore
  }
  notify()
}

let initialised = false

/** Call once before rendering: applies the theme and starts listening for system/other-tab changes. */
export function initTheme(): void {
  if (initialised || typeof window === "undefined") return
  initialised = true
  applyTheme(getTheme())

  window.matchMedia(DARK_QUERY).addEventListener("change", () => {
    if (readStoredTheme() === null) notify()
  })
  window.addEventListener("storage", (event) => {
    if (event.key === THEME_STORAGE_KEY) notify()
  })
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** React hook: current theme plus setters. */
export function useTheme(): {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
} {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme)
  const set = useCallback((next: Theme) => setTheme(next), [])
  const toggle = useCallback(() => toggleTheme(), [])
  return { theme, setTheme: set, toggleTheme: toggle }
}
