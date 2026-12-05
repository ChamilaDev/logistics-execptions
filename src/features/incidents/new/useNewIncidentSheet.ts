import { useCallback } from "react"
import { useSearchParams } from "react-router-dom"

/**
 * The New incident sheet is driven by `?new=1` on whatever page you are on,
 * so it can open from anywhere and /incidents?new=1 deep-links to it.
 */
export function useNewIncidentSheet() {
  const [params, setParams] = useSearchParams()
  const open = params.get("new") === "1"

  const setOpen = useCallback(
    (next: boolean) =>
      setParams(
        (prev) => {
          const updated = new URLSearchParams(prev)
          if (next) updated.set("new", "1")
          else updated.delete("new")
          return updated
        },
        { replace: !next }
      ),
    [setParams]
  )

  return { open, setOpen }
}
