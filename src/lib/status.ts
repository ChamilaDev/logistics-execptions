// Driftwatch status + severity palette.
// Every status/severity renders as a soft pill: tinted background, coloured text, 6px dot, 8px radius.

export type Tone = "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "grey";

export const toneClasses: Record<Tone, string> = {
  red: "bg-status-red-bg text-status-red",
  orange: "bg-status-orange-bg text-status-orange",
  yellow: "bg-status-yellow-bg text-status-yellow",
  green: "bg-status-green-bg text-status-green",
  blue: "bg-status-blue-bg text-status-blue",
  purple: "bg-status-purple-bg text-status-purple",
  grey: "bg-status-grey-bg text-status-grey",
};

// Vivid fills for progress bars, dots, chart series and group strips (never for text).
export const toneFill: Record<Tone, string> = {
  red: "bg-vivid-red",
  orange: "bg-vivid-orange",
  yellow: "bg-vivid-yellow",
  green: "bg-vivid-green",
  blue: "bg-primary",
  purple: "bg-vivid-purple",
  grey: "bg-vivid-grey",
};

// Strong tone text on the panel (group titles, icons). Passes 4.5:1 on bg-card in both themes.
export const toneText: Record<Tone, string> = {
  red: "text-status-red",
  orange: "text-status-orange",
  yellow: "text-status-yellow",
  green: "text-status-green",
  blue: "text-status-blue",
  purple: "text-status-purple",
  grey: "text-status-grey",
};

// 4px left strip on the first column of grouped tables (vivid, decorative).
export const toneStrip: Record<Tone, string> = {
  red: "border-l-4 border-l-vivid-red",
  orange: "border-l-4 border-l-vivid-orange",
  yellow: "border-l-4 border-l-vivid-yellow",
  green: "border-l-4 border-l-vivid-green",
  blue: "border-l-4 border-l-primary",
  purple: "border-l-4 border-l-vivid-purple",
  grey: "border-l-4 border-l-vivid-grey",
};

export const tones: Tone[] = ["red", "orange", "yellow", "green", "blue", "purple", "grey"];

export type Severity = "critical" | "high" | "medium" | "low";
export const severity: Record<Severity, { label: string; tone: Tone }> = {
  critical: { label: "Critical", tone: "red" },
  high: { label: "High", tone: "orange" },
  medium: { label: "Medium", tone: "yellow" },
  low: { label: "Low", tone: "grey" },
};

export type IncidentStatus = "needs_owner" | "working" | "awaiting_approval" | "recovering" | "blocked" | "resolved";
export const incidentStatus: Record<IncidentStatus, { label: string; tone: Tone }> = {
  needs_owner: { label: "Needs owner", tone: "grey" },
  working: { label: "Working on it", tone: "orange" },
  awaiting_approval: { label: "Awaiting approval", tone: "purple" },
  recovering: { label: "Recovering", tone: "blue" },
  blocked: { label: "Blocked", tone: "red" },
  resolved: { label: "Resolved", tone: "green" },
};

export type ShipmentStatus = "on_track" | "at_risk" | "delayed" | "held" | "silent" | "delivered";
export const shipmentStatus: Record<ShipmentStatus, { label: string; tone: Tone }> = {
  on_track: { label: "On track", tone: "green" },
  at_risk: { label: "At risk", tone: "orange" },
  delayed: { label: "Delayed", tone: "red" },
  held: { label: "Held", tone: "purple" },
  silent: { label: "Tracking silent", tone: "grey" },
  delivered: { label: "Delivered", tone: "blue" },
};

export type AccountHealth = "at_risk" | "watch" | "healthy";
export const accountHealth: Record<AccountHealth, { label: string; tone: Tone }> = {
  at_risk: { label: "At risk", tone: "red" },
  watch: { label: "Watch", tone: "orange" },
  healthy: { label: "Healthy", tone: "green" },
};

export type HubState = "flowing" | "slow" | "congested" | "no_signal";
export const hubState: Record<HubState, { label: string; tone: Tone }> = {
  flowing: { label: "Flowing", tone: "green" },
  slow: { label: "Slow", tone: "orange" },
  congested: { label: "Congested", tone: "red" },
  no_signal: { label: "No signal", tone: "grey" },
};

export type FeedHealth = "healthy" | "slow" | "down";
export const feedHealth: Record<FeedHealth, { label: string; tone: Tone }> = {
  healthy: { label: "Healthy", tone: "green" },
  slow: { label: "Slow", tone: "orange" },
  down: { label: "Down", tone: "red" },
};

export type DecisionStage = "choose" | "approval" | "ready" | "running" | "done";
export const decisionStage: Record<DecisionStage, { label: string; tone: Tone }> = {
  choose: { label: "Choose a playbook", tone: "grey" },
  approval: { label: "Needs approval", tone: "purple" },
  ready: { label: "Ready to run", tone: "blue" },
  running: { label: "Running", tone: "orange" },
  done: { label: "Done this week", tone: "green" },
};
