import { useId, type FormEvent } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { KeyRound } from "lucide-react"
import { toast } from "sonner"

import { BrandMark } from "@/components/layout/BrandLogo"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { workspace } from "@/data/mock-data"
import { safeNext, signIn as startSession } from "@/lib/session"

const pillars = [
  { title: "Spot it", text: "Carrier, terminal and sensor feeds in one stream" },
  { title: "Plan it", text: "Compare playbooks by cost, time and risk" },
  { title: "Say it", text: "Tell the account before they have to ask" },
]

/** Sign in: no app shell and no real authentication; every way in opens the demo. */
export function LoginPage() {
  const id = useId()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = safeNext(params.get("next"))

  /** No real authentication: every way in starts the demo session and opens the app. */
  const enter = () => {
    startSession()
    navigate(next, { replace: true })
  }
  const signIn = (e: FormEvent) => {
    e.preventDefault()
    enter()
  }
  const demoOnly = (what: string) => toast(what, { description: "Demo only: use Open demo or Sign in." })

  return (
    <div className="flex min-h-svh flex-wrap bg-panel">
      <title>Sign in — Driftwatch</title>

      {/* Fixed navy panel in both themes. */}
      <section className="flex flex-[1_1_480px] flex-col justify-between gap-10 bg-brand-navy px-8 py-10 text-white md:px-14 md:py-12">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-[22px] leading-7 font-semibold">Driftwatch</span>
        </div>
        <div className="max-w-[520px]">
          <p className="font-heading text-4xl leading-[1.2] font-semibold md:text-[44px] md:leading-[54px]">
            Catch the drift before your customer does.
          </p>
          <p className="mt-4 text-lg leading-7 text-on-navy-muted">
            One shared desk for port delays, cold-chain alarms and customs holds, with a recovery plan and an account update for each.
          </p>
        </div>
        <ul className="grid max-w-[560px] grid-cols-1 gap-3 sm:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.title} className="rounded-xl bg-brand-navy-raised px-4 py-3.5">
              <p className="font-heading text-[15px] font-semibold">{p.title}</p>
              <p className="mt-1 text-[13px] leading-[18px] text-on-navy-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <main className="relative flex flex-[1_1_480px] items-center justify-center px-6 py-12">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <div className="flex w-full max-w-[400px] flex-col gap-5">
          <div>
            <h1>Sign in</h1>
            <p className="mt-1 text-muted-foreground">Welcome back to your disruption desk.</p>
          </div>

          <Button variant="secondary" size="lg" className="w-full" onClick={() => demoOnly("Company SSO isn’t connected")}>
            <KeyRound aria-hidden="true" />
            Continue with company SSO
          </Button>

          <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
            <Separator className="flex-1" />
            or with email
            <Separator className="flex-1" />
          </div>

          <form onSubmit={signIn} className="flex flex-col gap-5">
            <div>
              <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium">
                Work email
              </label>
              <Input id={`${id}-email`} type="email" autoComplete="username" placeholder="you@company.com" />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor={`${id}-password`} className="text-sm font-medium">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => demoOnly("Password reset")}
                  className="rounded-sm text-[13px] text-primary-text outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/40"
                >
                  Forgot it?
                </button>
              </div>
              <Input id={`${id}-password`} type="password" autoComplete="current-password" placeholder="Your password" />
            </div>
            <div className="flex items-center gap-2 text-[13px]">
              <Checkbox id={`${id}-keep`} defaultChecked />
              <label htmlFor={`${id}-keep`}>Keep me signed in on this device</label>
            </div>
            <Button type="submit" size="lg" className="w-full">
              Sign in
            </Button>
          </form>

          <p className="text-center text-[13px] text-muted-foreground">
            New to Driftwatch?{" "}
            <button
              type="button"
              onClick={() => demoOnly("New workspaces")}
              className="rounded-sm text-primary-text outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/40"
            >
              Start a free workspace
            </button>
          </p>

          <div className="flex items-center gap-3.5 rounded-xl bg-brand-soft p-4">
            <div className="flex-1">
              <p className="font-semibold">Just looking around?</p>
              <p className="mt-0.5 text-[13px] text-muted-foreground">Open the {workspace.name} demo as Anika de Vries, Disruption Lead.</p>
            </div>
            <Button onClick={enter}>Open demo</Button>
          </div>
        </div>
      </main>
    </div>
  )
}
