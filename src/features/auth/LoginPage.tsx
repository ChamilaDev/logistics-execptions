import { Link } from "react-router-dom"

import { ScreenPlaceholder } from "@/components/common/ScreenPlaceholder"
import { BrandMark } from "@/components/layout/BrandLogo"
import { PageHeader } from "@/components/layout/PageHeader"
import { ThemeToggle } from "@/components/layout/ThemeToggle"
import { Button } from "@/components/ui/button"

/** Sign in: no app shell. */
export function LoginPage() {
  return (
    <main className="flex min-h-svh flex-col bg-background">
      <title>Sign in — Driftwatch</title>
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-lg leading-6 font-semibold">Driftwatch</span>
        </div>
        <ThemeToggle />
      </div>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="flex w-full max-w-xl flex-col gap-6 rounded-xl border bg-card p-6 shadow-card">
          <PageHeader
            title="Sign in"
            subtitle="Catch the drift before your customer does."
            actions={
              <Button asChild>
                <Link to="/">Open demo</Link>
              </Button>
            }
          />
          <ScreenPlaceholder reference="Login.dc.html" />
        </div>
      </div>
    </main>
  )
}
