import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

/** H1 + muted line + optional action, as at the top of each settings page. */
export function SettingsHeader({ title, subtitle, action }: { title: string; subtitle: ReactNode; action?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1>{title}</h1>
        <p className="mt-0.5 text-[13px] text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </header>
  )
}

/** Label above a control, with an optional hint below it. */
export function Field({
  id,
  label,
  hint,
  children,
  className,
}: {
  id: string
  label: string
  hint?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-semibold">
        {label}
      </label>
      {children}
      {hint ? <p className="mt-1 text-[13px] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

/** shadcn Select over a readonly option list. */
export function OptionSelect<T extends string>({
  id,
  value,
  options,
  onValueChange,
}: {
  id: string
  value: T
  options: readonly { value: T; label: string }[]
  onValueChange: (value: T) => void
}) {
  return (
    <Select
      value={value}
      onValueChange={(next) => {
        const match = options.find((o) => o.value === next)
        if (match) onValueChange(match.value)
      }}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Right-aligned Discard + Save changes. */
export function FormActions({ dirty, onSave, onDiscard }: { dirty: boolean; onSave: () => void; onDiscard: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      {dirty ? (
        <span className="mr-auto text-[13px] text-muted-foreground" aria-live="polite">
          You have unsaved changes
        </span>
      ) : null}
      <Button variant="ghost" onClick={onDiscard}>
        Discard
      </Button>
      <Button onClick={onSave}>Save changes</Button>
    </div>
  )
}
