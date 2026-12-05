import { useId, useState, type FormEvent } from "react"
import { Link } from "react-router-dom"
import { ChevronRight, Search, SearchX } from "lucide-react"
import { toast } from "sonner"

import { EmptyState } from "@/components/common/EmptyState"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { StatusPill } from "@/components/common/StatusPill"
import { Page } from "@/components/layout/Page"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { guides, lifecycle, systemStatus } from "@/data/mock-data"

const suggestions = ["How severity is set", "Writing to accounts", "Reopening an incident"]

const kinds = [
  { value: "question", label: "Question" },
  { value: "broken", label: "Something’s broken" },
  { value: "outage", label: "Outage" },
] as const
type Kind = (typeof kinds)[number]["value"]

/** Words that point a suggestion at the right guide. */
const keywords: Record<string, string[]> = {
  "Severity and rules": ["severity", "rule", "urgent", "critical"],
  "Talking to accounts": ["account", "writing", "message", "email", "template"],
  "Playbooks and approvals": ["approval", "limit", "playbook", "spend"],
  "Getting started": ["reopen", "close", "first", "start"],
  Connections: ["feed", "carrier", "sensor", "terminal", "connection"],
  "Roles and access": ["role", "access", "permission", "admin"],
}

function matchesGuide(g: (typeof guides)[number], q: string) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return true
  const haystack = `${g.title} ${g.text} ${(keywords[g.title] ?? []).join(" ")}`.toLowerCase()
  return words.some((w) => w.length > 2 && haystack.includes(w.replace(/s$/, "")))
}

export function HelpPage() {
  const [query, setQuery] = useState("")
  const shown = guides.filter((g) => matchesGuide(g, query))

  return (
    <Page title="Help centre">
      <section className="flex flex-col items-center gap-3.5 rounded-xl bg-brand-soft px-6 py-7 text-center">
        <h1>How can we help?</h1>
        <label className="flex h-11 w-full max-w-[560px] items-center gap-2 rounded-full border bg-panel px-3.5 text-muted-foreground focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary-soft">
          <Search className="size-4 shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search help"
            placeholder="Search guides, e.g. “approval limits”"
            className="w-full min-w-0 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
          />
        </label>
        <div className="flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setQuery(s)}
              className="inline-flex h-6 items-center rounded-full bg-panel px-2.5 text-xs font-medium text-foreground outline-none hover:bg-hover focus-visible:ring-[3px] focus-visible:ring-ring/40"
            >
              {s}
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="lifecycle-title">
        <h2 id="lifecycle-title">The incident lifecycle</h2>
        <ol className="mt-3 grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6">
          {lifecycle.map((step) => (
            <li key={step.n} className="rounded-xl border bg-card p-3.5 shadow-card">
              <StatusPill tone={step.tone} label={String(step.n)} aria-label={`Step ${step.n}`} />
              <p className="mt-2 font-semibold">{step.name}</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="flex flex-wrap items-start gap-6">
        <section aria-labelledby="guides-title" className="min-w-0 flex-[999_1_520px]">
          <div className="flex items-baseline justify-between gap-2">
            <h2 id="guides-title">Guides</h2>
            {query ? (
              <span className="text-[13px] text-muted-foreground" aria-live="polite">
                {shown.length} of {guides.length} match “{query}”
              </span>
            ) : null}
          </div>
          {shown.length === 0 ? (
            <EmptyState
              icon={SearchX}
              title="No guides match"
              description="Try other words, or ask the support team."
              className="mt-3"
              action={
                <Button variant="secondary" onClick={() => setQuery("")}>
                  Clear search
                </Button>
              }
            />
          ) : (
            <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {shown.map((g) => (
                <li key={g.title}>
                  <button
                    type="button"
                    onClick={() => toast(g.title, { description: "Articles open in the full help centre. Demo only." })}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl border bg-card p-4 text-left shadow-card outline-none transition-colors hover:border-primary/40 focus-visible:ring-[3px] focus-visible:ring-ring/40"
                  >
                    <span>
                      <span className="block font-semibold">{g.title}</span>
                      <span className="mt-1 block text-[13px] text-muted-foreground">{g.text}</span>
                    </span>
                    <ChevronRight
                      className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="flex min-w-0 flex-[1_1_340px] flex-col gap-4">
          <section aria-labelledby="status-title" className="rounded-xl border bg-card px-[18px] py-4 shadow-card">
            <h3 id="status-title">System status</h3>
            <ul className="mt-3 flex flex-col gap-2.5 text-[13px]">
              {systemStatus.map((s) => (
                <li key={s.name} className="flex items-center justify-between gap-2">
                  <span>{s.name}</span>
                  <StatusPill tone={s.tone} label={s.label} />
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-[13px] text-muted-foreground">
              PolRail Intermodal has sent nothing since 07:10.{" "}
              <Link to="/settings/connections" className="text-primary-text hover:underline">
                See connections
              </Link>
            </p>
          </section>
          <SupportForm />
        </aside>
      </div>
    </Page>
  )
}

function SupportForm() {
  const id = useId()
  const [text, setText] = useState("")
  const [kind, setKind] = useState<Kind>("question")
  const [error, setError] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) {
      setError(true)
      return
    }
    toast.success("Sent to support", {
      description: `${kinds.find((k) => k.value === kind)?.label} · usual first reply in about 30 minutes.`,
    })
    setText("")
    setError(false)
  }

  return (
    <form
      onSubmit={submit}
      aria-labelledby={`${id}-title`}
      noValidate
      className="flex flex-col gap-3 rounded-xl border bg-card px-[18px] py-4 shadow-card"
    >
      <h3 id={`${id}-title`}>Ask the support team</h3>
      <div>
        <label htmlFor={`${id}-text`} className="mb-1.5 block text-sm font-medium">
          What’s happening?
        </label>
        <Textarea
          id={`${id}-text`}
          rows={3}
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            if (error) setError(false)
          }}
          placeholder="Tell us what you expected and what happened"
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {error ? (
          <p id={`${id}-error`} className="mt-1 text-[13px] text-danger-text">
            Tell us a little about the problem first.
          </p>
        ) : null}
      </div>
      <SegmentedControl aria-label="Kind of request" options={kinds} value={kind} onValueChange={setKind} className="self-start" />
      <Button type="submit">Send to support</Button>
      <p className="text-[13px] text-muted-foreground">Usual first reply: about 30 minutes, 24/7.</p>
    </form>
  )
}
