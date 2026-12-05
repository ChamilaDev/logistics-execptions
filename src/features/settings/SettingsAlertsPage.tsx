import { useId } from "react"

import { SectionCard } from "@/components/common/SectionCard"
import { SegmentedControl } from "@/components/common/SegmentedControl"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import { alertEvents, currentUserId, personById, workspace } from "@/data/mock-data"
import { digestOptions, messageChannels, messageTemplates, useSettingsForm, type Digest } from "./settingsModel"
import { Field, FormActions, OptionSelect, SettingsHeader } from "./settingsUi"

const channels = [
  { key: "inApp", label: "In-app" },
  { key: "email", label: "Email" },
  { key: "push", label: "Mobile push" },
] as const
type ChannelKey = (typeof channels)[number]["key"]

const me = personById(currentUserId)

const initial = {
  events: alertEvents.map((e) => ({ inApp: e.inApp, email: e.email, push: e.push })),
  digest: "twice" as Digest,
  quiet: true,
  quietFrom: "22:00",
  quietUntil: "06:30",
  channel: "email" as (typeof messageChannels)[number]["value"],
  template: "delay-recovery" as (typeof messageTemplates)[number]["value"],
  signOff: `Kind regards,\n${me?.name ?? "Anika de Vries"}\n${workspace.name} · Disruption Desk`,
  copyManager: true,
}

export function SettingsAlertsPage() {
  const id = useId()
  const { values, set, dirty, save, discard } = useSettingsForm(initial, "Alert settings")

  const toggle = (row: number, key: ChannelKey, on: boolean) =>
    set(
      "events",
      values.events.map((e, i) => (i === row ? { ...e, [key]: on } : e)),
    )

  return (
    <>
      <title>{"Settings · Alerts — Driftwatch"}</title>
      <SettingsHeader title="Alerts" subtitle="How Driftwatch reaches you. These are your own settings; teammates choose theirs." />

      <SectionCard title="What you hear about">
        <Table className="min-w-[560px]">
          <TableHeader>
            <TableRow>
              <TableHead>Event</TableHead>
              {channels.map((c) => (
                <TableHead key={c.key} className="w-[110px] text-center">
                  {c.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {alertEvents.map((e, row) => (
              <TableRow key={e.name}>
                <TableCell className="py-2.5 whitespace-normal">
                  <p className="font-semibold">{e.name}</p>
                  <p className="text-[13px] text-muted-foreground">{e.detail}</p>
                </TableCell>
                {channels.map((c) => (
                  <TableCell key={c.key} className="text-center">
                    <Switch
                      checked={values.events[row][c.key]}
                      onCheckedChange={(on) => toggle(row, c.key, on)}
                      aria-label={`${c.label} for ${e.name}`}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </SectionCard>

      <div className="grid grid-cols-1 gap-5 rounded-xl border bg-card p-4 shadow-card sm:grid-cols-2 md:p-5">
        <section aria-labelledby={`${id}-digest`}>
          <h3 id={`${id}-digest`}>Email digest</h3>
          <p className="mt-0.5 mb-2.5 text-[13px] text-muted-foreground">Everything you didn’t get straight away, in one email.</p>
          <SegmentedControl
            aria-label="Email digest"
            options={digestOptions}
            value={values.digest}
            onValueChange={(v) => set("digest", v)}
            className="flex-wrap"
          />
        </section>
        <section aria-labelledby={`${id}-quiet`}>
          <h3 id={`${id}-quiet`}>Quiet hours</h3>
          <p className="mt-0.5 mb-2.5 text-[13px] text-muted-foreground">Critical incidents and approvals still come through.</p>
          <div className="flex flex-wrap items-center gap-2">
            <Switch checked={values.quiet} onCheckedChange={(on) => set("quiet", on)} aria-label="Quiet hours" />
            <Input
              type="time"
              aria-label="Quiet from"
              value={values.quietFrom}
              onChange={(e) => set("quietFrom", e.target.value)}
              disabled={!values.quiet}
              className="w-[136px]"
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="time"
              aria-label="Quiet until"
              value={values.quietUntil}
              onChange={(e) => set("quietUntil", e.target.value)}
              disabled={!values.quiet}
              className="w-[136px]"
            />
          </div>
        </section>
      </div>

      <SectionCard title="Account message defaults" contentClassName="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field id={`${id}-channel`} label="Default channel">
            <OptionSelect id={`${id}-channel`} value={values.channel} options={messageChannels} onValueChange={(v) => set("channel", v)} />
          </Field>
          <Field id={`${id}-template`} label="Default template">
            <OptionSelect
              id={`${id}-template`}
              value={values.template}
              options={messageTemplates}
              onValueChange={(v) => set("template", v)}
            />
          </Field>
        </div>
        <Field id={`${id}-sign`} label="Sign-off">
          <Textarea id={`${id}-sign`} rows={3} value={values.signOff} onChange={(e) => set("signOff", e.target.value)} />
        </Field>
        <div className="flex items-center gap-2.5 text-sm">
          <Checkbox id={`${id}-copy`} checked={values.copyManager} onCheckedChange={(c) => set("copyManager", c === true)} />
          <label htmlFor={`${id}-copy`}>Always copy the account manager</label>
        </div>
      </SectionCard>

      <FormActions dirty={dirty} onSave={save} onDiscard={discard} />
    </>
  )
}
