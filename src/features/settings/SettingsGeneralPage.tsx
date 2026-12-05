import { useId } from "react"
import { toast } from "sonner"

import { SectionCard } from "@/components/common/SectionCard"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { emailAccents, workspace } from "@/data/mock-data"
import { readableTextClass } from "@/lib/color"
import { cn } from "@/lib/utils"
import { currencies, timeZones, unitSystems, useSettingsForm, weekdays, weekStarts } from "./settingsModel"
import { Field, FormActions, OptionSelect, SettingsHeader } from "./settingsUi"

const initial = {
  name: workspace.name,
  domain: workspace.domain,
  accent: "navy",
  timeZone: "Europe/Amsterdam" as (typeof timeZones)[number]["value"],
  currency: "EUR" as (typeof currencies)[number]["value"],
  units: "metric" as (typeof unitSystems)[number]["value"],
  weekStart: "monday" as (typeof weekStarts)[number]["value"],
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"] as string[],
  opens: "06:00",
  closes: "22:00",
}

export function SettingsGeneralPage() {
  const id = useId()
  const { values, set, dirty, save, discard } = useSettingsForm(initial, "General settings")
  const zone = timeZones.find((z) => z.value === values.timeZone) ?? timeZones[0]
  const navy = emailAccents[0].color

  return (
    <>
      <title>{"Settings · General — Driftwatch"}</title>
      <SettingsHeader title="General" subtitle="Your workspace name, brand and the region every time, cost and report uses." />

      <SectionCard title="Identity" contentClassName="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <span
            aria-hidden="true"
            className="inline-flex size-14 shrink-0 items-center justify-center rounded-lg bg-brand-navy font-heading text-base font-bold text-white dark:ring-1 dark:ring-border"
          >
            {workspace.initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Logo</p>
            <p className="text-[13px] text-muted-foreground">Shown in the top bar and in account emails. PNG or SVG, at least 256 px.</p>
          </div>
          <Button variant="secondary" onClick={() => toast("Upload new logo", { description: "Demo only: there’s nowhere to upload to." })}>
            Upload new
          </Button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id={`${id}-name`} label="Workspace name">
            <Input id={`${id}-name`} value={values.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field id={`${id}-domain`} label="Email domain" hint="Anyone with this domain can ask to join.">
            <Input id={`${id}-domain`} value={values.domain} onChange={(e) => set("domain", e.target.value)} />
          </Field>
        </div>
        <fieldset>
          <legend className="mb-1.5 text-[13px] font-semibold">Accent colour for account emails</legend>
          <div className="flex flex-wrap gap-2.5">
            {emailAccents.map((a) => (
              <label key={a.id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name={`${id}-accent`}
                  value={a.id}
                  checked={values.accent === a.id}
                  onChange={() => set("accent", a.id)}
                  aria-label={a.label}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  // Swatch colour is data (emailAccents), not a theme token.
                  style={{ backgroundColor: a.color }}
                  className={cn(
                    "block size-7 rounded-full ring-offset-2 ring-offset-card transition-shadow",
                    a.color === navy && "dark:ring-1 dark:ring-border",
                    "peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/60 peer-checked:ring-2 peer-checked:ring-primary",
                  )}
                />
                {values.accent === a.id ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 flex items-center justify-center text-[11px] font-bold",
                      readableTextClass(a.color),
                    )}
                  >
                    ✓
                  </span>
                ) : null}
              </label>
            ))}
          </div>
        </fieldset>
      </SectionCard>

      <SectionCard title="Region">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id={`${id}-tz`} label="Time zone" hint={`It’s ${zone.now} there now.`}>
            <OptionSelect id={`${id}-tz`} value={values.timeZone} options={timeZones} onValueChange={(v) => set("timeZone", v)} />
          </Field>
          <Field id={`${id}-cur`} label="Currency">
            <OptionSelect id={`${id}-cur`} value={values.currency} options={currencies} onValueChange={(v) => set("currency", v)} />
          </Field>
          <Field id={`${id}-units`} label="Units">
            <OptionSelect id={`${id}-units`} value={values.units} options={unitSystems} onValueChange={(v) => set("units", v)} />
          </Field>
          <Field id={`${id}-week`} label="Week starts on">
            <OptionSelect id={`${id}-week`} value={values.weekStart} options={weekStarts} onValueChange={(v) => set("weekStart", v)} />
          </Field>
        </div>
      </SectionCard>

      <SectionCard
        title="Desk hours"
        description="Outside these hours, critical incidents go to the on-call person instead of the whole team."
      >
        <div className="flex flex-wrap items-center gap-3">
          <ToggleGroup
            type="multiple"
            aria-label="Desk days"
            value={values.days}
            onValueChange={(days) =>
              set(
                "days",
                weekdays.filter((d) => days.includes(d)),
              )
            }
          >
            {weekdays.map((d) => (
              <ToggleGroupItem key={d} value={d}>
                {d}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <div className="flex items-center gap-2">
            <Input
              type="time"
              aria-label="Opens at"
              value={values.opens}
              onChange={(e) => set("opens", e.target.value)}
              className="w-[136px]"
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="time"
              aria-label="Closes at"
              value={values.closes}
              onChange={(e) => set("closes", e.target.value)}
              className="w-[136px]"
            />
          </div>
        </div>
        {values.days.length === 0 ? (
          <p className="mt-2 text-[13px] text-danger-text">Pick at least one day, or critical incidents only reach on-call.</p>
        ) : null}
      </SectionCard>

      <section
        aria-labelledby={`${id}-demo`}
        className="flex flex-wrap items-center gap-4 rounded-xl border bg-card p-4 shadow-card md:p-5"
      >
        <div className="min-w-0 flex-[1_1_360px]">
          <h3 id={`${id}-demo`}>Demo data</h3>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            This workspace runs on sample data. Resetting brings back the 3 December scenario at 14:20.
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={() => toast("Demo reset", { description: "The sample data is fixed, so you’re already at 3 December, 14:20." })}
        >
          Reset demo
        </Button>
      </section>

      <FormActions dirty={dirty} onSave={save} onDiscard={discard} />
    </>
  )
}
