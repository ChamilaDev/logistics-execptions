import { Fragment } from "react"
import { Link } from "react-router-dom"

/** Renders text with every "INC-1234" turned into a link to that incident. */
export function IncidentText({ text }: { text: string }) {
  const parts = text.split(/(INC-\d+)/)
  return (
    <>
      {parts.map((part, i) =>
        /^INC-\d+$/.test(part) ? (
          <Link key={i} to={`/incidents/${part}`} className="font-medium text-primary-text hover:underline">
            {part}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  )
}
