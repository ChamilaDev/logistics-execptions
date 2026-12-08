import { redirect, type LoaderFunctionArgs } from "react-router-dom"

/**
 * Demo "session": a flag in sessionStorage, no real authentication.
 * Each new visit (new tab or browser session) starts at /login; once in, you stay in until you sign out.
 */
const KEY = "driftwatch-signed-in"

export const isSignedIn = () => sessionStorage.getItem(KEY) === "1"
export const signIn = () => sessionStorage.setItem(KEY, "1")
export const signOut = () => sessionStorage.removeItem(KEY)

/** Only same-app paths, never another origin (e.g. "//evil.example"). */
export const safeNext = (next: string | null) => (next && next.startsWith("/") && !next.startsWith("//") ? next : "/")

/** Route loader for the app shell: send visitors who haven't signed in to /login, remembering where they were going. */
export function requireSignIn({ request }: LoaderFunctionArgs) {
  if (isSignedIn()) return null
  const url = new URL(request.url)
  const next = url.pathname + url.search
  return redirect(next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`)
}
