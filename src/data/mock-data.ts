// Driftwatch mock data.
// Fictional company, people, carriers and systems. "Now" = Thu 3 Dec 2026, 14:20 CET. Currency EUR.
import type {
  Severity, IncidentStatus, ShipmentStatus, AccountHealth, HubState, FeedHealth, DecisionStage, Tone,
} from "@/lib/status";

export const NOW = "2026-12-03T14:20:00+01:00";

export const workspace = {
  name: "Halden & Rowe Freight",
  initials: "H&R",
  domain: "haldenrowe.example",
  timezone: "Central European Time — Amsterdam",
  currency: "EUR",
  shipmentsMoving: 1286,
  hubs: 14,
};

// ---------- People ----------
export type Person = { id: string; name: string; initials: string; color: string; role: string; team: string; email: string; status: "active" | "off_shift" | "invited"; openIncidents: number; lastSeen: string; tag?: string };
export const people: Person[] = [
  { id: "av", name: "Anika de Vries", initials: "AV", color: "#0073ea", role: "Disruption Lead", team: "Disruption Desk · Rotterdam", email: "anika.devries@haldenrowe.example", status: "active", openIncidents: 4, lastSeen: "now", tag: "You" },
  { id: "jb", name: "Jonas Berg", initials: "JB", color: "#cab641", role: "Operations Manager", team: "Operations", email: "jonas.berg@haldenrowe.example", status: "active", openIncidents: 0, lastSeen: "6 m ago" },
  { id: "tw", name: "Tomasz Wójcik", initials: "TW", color: "#037f4c", role: "Coordinator", team: "Disruption Desk · Rotterdam", email: "tomasz.wojcik@haldenrowe.example", status: "active", openIncidents: 5, lastSeen: "2 m ago" },
  { id: "lh", name: "Lena Hoffmann", initials: "LH", color: "#9d50dd", role: "Coordinator", team: "Disruption Desk · Hamburg", email: "lena.hoffmann@haldenrowe.example", status: "active", openIncidents: 4, lastSeen: "9 m ago" },
  { id: "mb", name: "Marco Bianchi", initials: "MB", color: "#e2445c", role: "Coordinator", team: "Disruption Desk · Milan", email: "marco.bianchi@haldenrowe.example", status: "active", openIncidents: 3, lastSeen: "14 m ago" },
  { id: "sa", name: "Sofia Almeida", initials: "SA", color: "#ff642e", role: "Coordinator", team: "Disruption Desk · Rotterdam", email: "sofia.almeida@haldenrowe.example", status: "active", openIncidents: 3, lastSeen: "21 m ago" },
  { id: "km", name: "Kenji Mori", initials: "KM", color: "#00a9ff", role: "Coordinator", team: "Disruption Desk · Singapore", email: "kenji.mori@haldenrowe.example", status: "off_shift", openIncidents: 1, lastSeen: "6 h ago" },
  { id: "em", name: "Elise Martin", initials: "EM", color: "#00c875", role: "Account Manager", team: "Key Accounts", email: "elise.martin@haldenrowe.example", status: "active", openIncidents: 0, lastSeen: "18 m ago" },
  { id: "rt", name: "Rui Tanaka", initials: "RT", color: "#784bd1", role: "Account Manager", team: "Accounts · APAC", email: "rui.tanaka@haldenrowe.example", status: "active", openIncidents: 0, lastSeen: "1 h ago" },
  { id: "ns", name: "Noor Saleh", initials: "NS", color: "#579bfc", role: "Admin", team: "IT & Systems", email: "noor.saleh@haldenrowe.example", status: "active", openIncidents: 0, lastSeen: "3 h ago", tag: "Owner" },
  { id: "so", name: "Sam Okoro", initials: "SO", color: "#ff158a", role: "Account Manager", team: "Accounts · EU", email: "sam.okoro@haldenrowe.example", status: "active", openIncidents: 0, lastSeen: "40 m ago" },
  { id: "pv", name: "Pieter Vos", initials: "PV", color: "#c4c4c4", role: "Coordinator", team: "Disruption Desk · Antwerp", email: "pieter.vos@haldenrowe.example", status: "invited", openIncidents: 0, lastSeen: "—" },
];
export const currentUserId = "av";

// ---------- Accounts ----------
export type Account = { id: string; name: string; initials: string; color: string; sector: string; city: string; tier: "Key account" | "Priority" | "Standard"; health: AccountHealth; moving: number; openIncidents: number; onTime30d: number; managerId: string; note: string; since: number };
export const accounts: Account[] = [
  { id: "velora", name: "Velora Pharma", initials: "VP", color: "#784bd1", sector: "Pharmaceuticals", city: "Basel, CH", tier: "Key account", health: "at_risk", moving: 42, openIncidents: 3, onTime30d: 97.1, managerId: "em", note: "€86k exposed", since: 2021 },
  { id: "tavira", name: "Tavira Foods", initials: "TF", color: "#037f4c", sector: "Chilled food", city: "Lisbon, PT", tier: "Key account", health: "at_risk", moving: 37, openIncidents: 2, onTime30d: 94.8, managerId: "em", note: "€41k exposed", since: 2020 },
  { id: "okami", name: "Okami Electronics", initials: "OE", color: "#0073ea", sector: "Consumer electronics", city: "Osaka, JP", tier: "Priority", health: "watch", moving: 58, openIncidents: 2, onTime30d: 95.6, managerId: "rt", note: "€122k exposed", since: 2019 },
  { id: "brightfold", name: "Brightfold Apparel", initials: "BA", color: "#ff642e", sector: "Fashion", city: "Manchester, UK", tier: "Priority", health: "watch", moving: 31, openIncidents: 1, onTime30d: 93.9, managerId: "rt", note: "Last update 26 h ago", since: 2022 },
  { id: "kestrel", name: "Kestrel Medical", initials: "KM", color: "#e2445c", sector: "Medical devices", city: "Leiden, NL", tier: "Key account", health: "watch", moving: 19, openIncidents: 1, onTime30d: 98.2, managerId: "em", note: "€30k exposed", since: 2023 },
  { id: "nordwind", name: "Nordwind Turbine Parts", initials: "NT", color: "#00a9ff", sector: "Energy", city: "Aarhus, DK", tier: "Standard", health: "healthy", moving: 24, openIncidents: 1, onTime30d: 96.4, managerId: "so", note: "Rail strike, recovering", since: 2021 },
  { id: "polaris", name: "Polaris Auto Parts", initials: "PA", color: "#9d50dd", sector: "Automotive", city: "Stuttgart, DE", tier: "Priority", health: "healthy", moving: 66, openIncidents: 1, onTime30d: 96.9, managerId: "so", note: "On plan", since: 2018 },
  { id: "casalumen", name: "Casa Lumen Furniture", initials: "CL", color: "#cab641", sector: "Home", city: "Milan, IT", tier: "Standard", health: "healthy", moving: 27, openIncidents: 2, onTime30d: 95.1, managerId: "so", note: "On plan", since: 2022 },
  { id: "greenleaf", name: "Greenleaf Grocers", initials: "GG", color: "#00c875", sector: "Retail", city: "Lyon, FR", tier: "Standard", health: "healthy", moving: 48, openIncidents: 1, onTime30d: 97.8, managerId: "rt", note: "On plan", since: 2020 },
  { id: "juniper", name: "Juniper Toys", initials: "JT", color: "#ff158a", sector: "Toys", city: "Leeds, UK", tier: "Standard", health: "healthy", moving: 15, openIncidents: 1, onTime30d: 96.0, managerId: "so", note: "On plan", since: 2024 },
];

export const accountContacts: Record<string, { order: number; name: string; title: string; email: string; phone?: string; preference: string }[]> = {
  velora: [
    { order: 1, name: "Dr. Hanna Keller", title: "Supply Chain Quality Lead", email: "hanna.keller@velora-pharma.example", phone: "+41 61 555 0142", preference: "Prefers email · all cold-chain alarms" },
    { order: 2, name: "Matteo Rossi", title: "Inbound Logistics Manager, Basel DC", email: "matteo.rossi@velora-pharma.example", phone: "+41 61 555 0177", preference: "Prefers phone · delivery slot changes" },
    { order: 3, name: "Clara Duarte", title: "Head of Procurement", email: "clara.duarte@velora-pharma.example", preference: "Escalations only · cost over €5,000" },
  ],
};

export const accountMessages: Record<string, { subject: string; context: string; to: string; byId: string; when: string; state: "Read" | "Sent"; body?: string[]; reply?: { from: string; initials: string; when: string; text: string } }[]> = {
  velora: [
    { subject: "HR-58214 vaccines to Basel: temperature alarm handled, delivery on time", context: "INC-3112", to: "Dr. Hanna Keller", byId: "av", when: "today 14:52", state: "Read",
      body: ["Dear Dr. Keller,", "At 13:47 today a power fault at the ECT Delta terminal cut shore power to your container MSKU 771204-3. A mobile generator has been connected and the temperature is coming back into range.", "Delivery to Basel DC is still expected at 04:50 tomorrow, ahead of the 06:00 slot."],
      reply: { from: "Dr. Hanna Keller", initials: "HK", when: "15:06", text: "Thank you, Anika. Please send the logger file to QA once it arrives. We will release the batch on receipt." } },
    { subject: "Customs paperwork received for HR-57702", context: "INC-3079", to: "Matteo Rossi", byId: "sa", when: "yesterday", state: "Read" },
    { subject: "Storm Elin: possible delays on Rotterdam arrivals", context: "Account notice", to: "all contacts", byId: "em", when: "1 Dec", state: "Sent" },
    { subject: "November performance report", context: "Monthly report", to: "Clara Duarte", byId: "em", when: "1 Dec", state: "Read" },
  ],
};

export const accountCommitments: Record<string, { text: string; result: string; tone: Tone | null }[]> = {
  velora: [
    { text: "Update within 1 h of a cold-chain alarm", result: "Met", tone: "green" },
    { text: "Delivery inside the booked slot ±2 h", result: "2 misses", tone: "orange" },
    { text: "Temperature log with every delivery", result: "Met", tone: "green" },
    { text: "€500 credit per late delivery", result: "€1,000 this quarter", tone: null },
  ],
};

// on-time % by week, 12 weeks, ending this week
export const accountOnTimeWeekly: Record<string, { week: string; value: number }[]> = {
  velora: [
    { week: "8 Sep", value: 98.3 }, { week: "15 Sep", value: 98.6 }, { week: "22 Sep", value: 99.0 }, { week: "29 Sep", value: 97.9 },
    { week: "6 Oct", value: 98.4 }, { week: "13 Oct", value: 99.2 }, { week: "20 Oct", value: 98.2 }, { week: "27 Oct", value: 98.8 },
    { week: "3 Nov", value: 97.2 }, { week: "10 Nov", value: 97.6 }, { week: "17 Nov", value: 96.6 }, { week: "This week", value: 96.2 },
  ],
};

// Account detail that only exists for the featured account (Velora Pharma).
export type AccountExtraIncident = { id: string; title: string; shipmentId: string; severity: Severity; status: IncidentStatus; ownerId: string | null };
export const accountDetail: Record<string, {
  excursionsThisQuarter: number;
  lastUpdate: { time: string; byId: string };
  causes90d: { cause: string; count: number }[];
  /** Open incidents that are not on today's board (the board only holds a sample). */
  extraIncidents: AccountExtraIncident[];
}> = {
  velora: {
    excursionsThisQuarter: 2,
    lastUpdate: { time: "14:52", byId: "av" },
    causes90d: [
      { cause: "Cold-chain alarms", count: 6 }, { cause: "Port congestion", count: 4 },
      { cause: "Customs & documents", count: 3 }, { cause: "Weather", count: 2 },
    ],
    extraIncidents: [
      { id: "INC-3113", title: "Genset alarm near Venlo", shipmentId: "HR-58302", severity: "high", status: "working", ownerId: "av" },
      { id: "INC-3079", title: "Missing GDP certificate", shipmentId: "HR-57702", severity: "medium", status: "recovering", ownerId: "sa" },
    ],
  },
};

// ---------- Hubs ----------
export type Hub = { id: string; name: string; operators?: string; state: HubState; incidents: number; dwell: string; note: string; onSite?: number; x: number; y: number };
// x/y = position on the 1000×700 schematic map (see reference/Network.dc.html)
export const hubs: Hub[] = [
  { id: "felixstowe", name: "Felixstowe", state: "congested", incidents: 7, dwell: "+9 h", note: "Berth queue 11", x: 300, y: 280 },
  { id: "rotterdam", name: "Rotterdam Maasvlakte", operators: "ECT Delta · Euromax · RWG", state: "congested", incidents: 5, dwell: "+6 h", note: "Power fault on block K7 since 13:47", onSite: 214, x: 380, y: 300 },
  { id: "antwerp", name: "Antwerp Gateway", state: "slow", incidents: 4, dwell: "+3 h", note: "", x: 360, y: 340 },
  { id: "gdansk", name: "Gdańsk DCT", state: "slow", incidents: 1, dwell: "+2 h", note: "Rail strike from 06:00", x: 690, y: 200 },
  { id: "hamburg", name: "Hamburg CTA", state: "flowing", incidents: 2, dwell: "+1 h", note: "Normal", x: 500, y: 220 },
  { id: "singapore", name: "Singapore Tuas", state: "flowing", incidents: 1, dwell: "On normal", note: "", x: 0, y: 0 },
  { id: "duisburg", name: "Duisburg", state: "flowing", incidents: 0, dwell: "", note: "", x: 440, y: 340 },
  { id: "basel", name: "Basel", state: "flowing", incidents: 0, dwell: "", note: "", x: 450, y: 500 },
  { id: "munich", name: "Munich", state: "flowing", incidents: 0, dwell: "", note: "", x: 560, y: 470 },
  { id: "milan", name: "Milan", state: "flowing", incidents: 0, dwell: "", note: "", x: 500, y: 590 },
  { id: "lyon", name: "Lyon", state: "flowing", incidents: 0, dwell: "", note: "", x: 370, y: 560 },
  { id: "budapest", name: "Budapest", state: "flowing", incidents: 0, dwell: "", note: "", x: 730, y: 500 },
  { id: "valencia", name: "Valencia", state: "no_signal", incidents: 0, dwell: "", note: "", x: 190, y: 680 },
];
export const lanes: { from: string; to: string; state: HubState; dashed?: boolean }[] = [
  { from: "rotterdam", to: "basel", state: "congested" }, { from: "felixstowe", to: "rotterdam", state: "congested", dashed: true },
  { from: "rotterdam", to: "hamburg", state: "flowing" }, { from: "hamburg", to: "gdansk", state: "flowing" }, { from: "gdansk", to: "duisburg", state: "slow" },
  { from: "antwerp", to: "duisburg", state: "slow" }, { from: "duisburg", to: "munich", state: "flowing" }, { from: "milan", to: "munich", state: "flowing" },
  { from: "valencia", to: "lyon", state: "no_signal", dashed: true }, { from: "lyon", to: "basel", state: "flowing" }, { from: "munich", to: "budapest", state: "flowing" },
];

// ---------- Incidents ----------
export type Incident = {
  id: string; title: string; shipmentId: string; accountId: string; location: string; hubId?: string;
  severity: Severity; status: IncidentStatus; ownerId: string | null; breachIn: string | null; exposure: number; updated: string; cause: string;
};
export const incidents: Incident[] = [
  { id: "INC-3112", title: "Reefer power loss", shipmentId: "HR-58214", accountId: "velora", location: "Rotterdam Maasvlakte", hubId: "rotterdam", severity: "critical", status: "needs_owner", ownerId: null, breachIn: "3 h 40 m", exposure: 86000, updated: "8 m ago", cause: "Cold-chain alarm" },
  { id: "INC-3109", title: "Temperature drift", shipmentId: "HR-58190", accountId: "tavira", location: "Felixstowe", hubId: "felixstowe", severity: "critical", status: "working", ownerId: "tw", breachIn: "5 h 10 m", exposure: 41500, updated: "22 m ago", cause: "Cold-chain alarm" },
  { id: "INC-3106", title: "Vessel diverted", shipmentId: "HR-57932", accountId: "kestrel", location: "North Sea · MV Aurelia", severity: "critical", status: "blocked", ownerId: "mb", breachIn: "7 h 05 m", exposure: 29800, updated: "41 m ago", cause: "Weather" },
  { id: "INC-3104", title: "Missed vessel cut-off", shipmentId: "HR-58077", accountId: "okami", location: "Antwerp Gateway", hubId: "antwerp", severity: "high", status: "awaiting_approval", ownerId: "lh", breachIn: "9 h 00 m", exposure: 122000, updated: "22 m ago", cause: "Port congestion" },
  { id: "INC-3101", title: "Customs hold", shipmentId: "HR-57990", accountId: "brightfold", location: "Hamburg CTA", hubId: "hamburg", severity: "high", status: "working", ownerId: "av", breachIn: "14 h 25 m", exposure: 38200, updated: "1 h ago", cause: "Customs & documents" },
  { id: "INC-3100", title: "Berth delay", shipmentId: "HR-57961", accountId: "casalumen", location: "Felixstowe", hubId: "felixstowe", severity: "high", status: "working", ownerId: "tw", breachIn: "16 h 10 m", exposure: 17400, updated: "1 h ago", cause: "Port congestion" },
  { id: "INC-3097", title: "Chassis shortage", shipmentId: "HR-57880", accountId: "polaris", location: "Rotterdam Waalhaven", hubId: "rotterdam", severity: "high", status: "recovering", ownerId: "sa", breachIn: "19 h 30 m", exposure: 54900, updated: "2 h ago", cause: "Equipment" },
  { id: "INC-3095", title: "Missing EUR.1 certificate", shipmentId: "HR-57842", accountId: "juniper", location: "Felixstowe", hubId: "felixstowe", severity: "high", status: "needs_owner", ownerId: null, breachIn: "22 h 00 m", exposure: 12600, updated: "3 h ago", cause: "Customs & documents" },
  { id: "INC-3098", title: "Rail strike", shipmentId: "HR-57901", accountId: "nordwind", location: "Gdańsk DCT", hubId: "gdansk", severity: "medium", status: "recovering", ownerId: "mb", breachIn: "1 d 2 h", exposure: 9800, updated: "1 h ago", cause: "Labour action" },
  { id: "INC-3093", title: "Tracking silent 6 h", shipmentId: "HR-57790", accountId: "greenleaf", location: "A1 near Lyon", severity: "medium", status: "working", ownerId: "km", breachIn: "1 d 6 h", exposure: 6200, updated: "4 h ago", cause: "Tracking silent" },
  { id: "INC-3090", title: "Damaged pallet wrap", shipmentId: "HR-57731", accountId: "casalumen", location: "Milan Segrate", severity: "medium", status: "resolved", ownerId: "sa", breachIn: null, exposure: 1150, updated: "5 h ago", cause: "Damage" },
];
export const incidentTotals = { open: 27, needsOwner: 3, breachRisk12h: 9, breachRiskValue: 214000, accountsAffected: 6, keyAccountsAffected: 2, spendThisWeek: 18420, weeklyBudget: 30000, resolvedToday: 11, since0800: 5,
  statusSplit: { needs_owner: 3, working: 11, awaiting_approval: 4, recovering: 6, blocked: 3 } };

// Detail for the featured incident (INC-3112)
export const incidentDetail = {
  id: "INC-3112",
  headline: "Reefer power loss at Maasvlakte",
  type: "Cold-chain alarm",
  route: "Rotterdam Maasvlakte → Basel → Zürich",
  equipment: "40′ reefer, 2–8 °C",
  opened: "14:12 by Driftwatch",
  commitment: "Basel DC, 4 Dec 06:00",
  steps: ["Detected", "Triage", "Owner", "Plan", "Notify", "Close"],
  suggestedOwners: [{ personId: "tw", reason: "cold chain" }, { personId: "sa", reason: "Rotterdam" }],
  shipment: [
    ["Container", "MSKU 771204-3"], ["Cargo", "Vaccines · 18 pallets"], ["Value", "€86,000"], ["Ocean leg", "Nordline · MV Nordic Halcyon"],
    ["On-carriage", "Rhein Kühltrans · road"], ["Planned delivery", "4 Dec, 06:00"], ["References", "PO 4410-882 · BL NDL22918"],
  ],
  temperature: { limit: 8, now: 8.6, allowanceLeft: "5 h 38 m", points: [
    { t: "10:00", v: 5.0 }, { t: "10:30", v: 5.1 }, { t: "11:00", v: 4.9 }, { t: "11:30", v: 5.0 }, { t: "12:00", v: 5.0 }, { t: "12:30", v: 5.1 },
    { t: "13:00", v: 5.0 }, { t: "13:30", v: 5.2 }, { t: "13:47", v: 6.2 }, { t: "13:55", v: 7.3 }, { t: "14:02", v: 8.0 }, { t: "14:09", v: 8.5 }, { t: "14:12", v: 8.6 },
  ] },
  timeline: [
    { day: "Today · Thursday 3 December", time: "14:12", kind: "driftwatch", tone: "purple" as Tone, title: "Driftwatch opened this incident", tag: "Automatic", text: "Rule “Reefer off power > 20 min on pharma cargo” matched. Severity set to Critical: key account, 2–8 °C cargo, commitment at risk." },
    { day: "Today · Thursday 3 December", time: "14:09", kind: "sensor", tone: "red" as Tone, title: "Temperature 8.6 °C", tag: "Sensor · RU-4471", text: "Above the 8 °C limit for 22 minutes. Unit is running on its battery pack." },
    { day: "Today · Thursday 3 December", time: "13:47", kind: "terminal", tone: "orange" as Tone, title: "Shore power lost at stack block K7", tag: "Terminal · ECT Delta", text: "Terminal reports a feeder fault affecting 14 reefer plugs. Engineers expected on site around 15:30." },
    { day: "Today · Thursday 3 December", time: "09:20", kind: "carrier", tone: "grey" as Tone, title: "Discharged from MV Nordic Halcyon", tag: "Carrier milestone", text: "Container MSKU 771204-3 placed on reefer plug K7-12." },
    { day: "Wednesday 2 December", time: "22:05", kind: "carrier", tone: "grey" as Tone, title: "Vessel berthed at ECT Delta", tag: "Carrier milestone", text: "11 hours late because of Storm Elin." },
  ],
  playbooks: [
    { key: "A", title: "Mobile genset, then road as planned", summary: "Rent a clip-on genset from Delta Reefer Services, keep the unit cooling, collect on schedule.", arrives: "4 Dec, 04:50", vsCommitment: "1 h 10 m early", early: true, cost: 1250, risk: { label: "Low", tone: "green" as Tone }, approval: "Not needed", badge: { label: "Recommended", tone: "green" as Tone }, bullets: ["Genset on site in 35 min (confirmed by phone, 14:31)", "Temperature back under 8 °C within about 40 min", "Uses 1 h 15 m of the 6 h allowance"], action: "Run playbook A", progress: 58 },
    { key: "B", title: "Move cargo to a standby reefer", summary: "Shuttle to Waalhaven, cross-dock into a pre-cooled trailer from the Rhein Kühltrans pool.", arrives: "4 Dec, 08:30", vsCommitment: "2 h 30 m late", early: false, cost: 2900, risk: { label: "Very low", tone: "green" as Tone }, approval: "Jonas Berg (Ops Manager)", badge: { label: "Needs approval", tone: "purple" as Tone }, bullets: ["Trailer free from 17:00", "Re-palletising needs a QA witness", "Velora must accept a late delivery window"], action: "Request approval", progress: 80 },
    { key: "C", title: "Wait for the terminal repair", summary: "Leave the container on plug K7-12 until ECT engineers restore the feeder.", arrives: "4 Dec, 10:00 (estimate)", vsCommitment: "4 h late", early: false, cost: 0, risk: { label: "High", tone: "red" as Tone }, approval: "Not needed", badge: { label: "Breaches", tone: "red" as Tone }, bullets: ["Repair time not confirmed", "Could use the whole 6 h allowance", "Batch may need QA release before use"], action: "Choose playbook C", progress: 92 },
  ],
  similarPast: [
    { id: "INC-2988", text: "genset failure at Maasvlakte, 14 Oct", result: "Playbook A · €1,100 · on time" },
    { id: "INC-2841", text: "shore power cut, Antwerp, 2 Sep", result: "Playbook B · €2,700 · 3 h late" },
    { id: "INC-2702", text: "reefer alarm, Hamburg, 19 Jul", result: "Waited · batch rejected" },
  ],
};

// ---------- Shipments ----------
export type Shipment = { id: string; equipment: string; accountId: string; lane: string; carrier: string; mode: "ocean" | "road" | "air_rail"; progress: number; status: ShipmentStatus; eta: string; incidentId?: string };
export const shipments: Shipment[] = [
  { id: "HR-58214", equipment: "MSKU 771204-3", accountId: "velora", lane: "Rotterdam → Basel", carrier: "Nordline", mode: "ocean", progress: 72, status: "delayed", eta: "4 Dec 04:50", incidentId: "INC-3112" },
  { id: "HR-58077", equipment: "CMAU 554019-8", accountId: "okami", lane: "Shanghai → Antwerp", carrier: "Orient Star", mode: "ocean", progress: 94, status: "at_risk", eta: "5 Dec 11:00", incidentId: "INC-3104" },
  { id: "HR-57990", equipment: "HLXU 302877-1", accountId: "brightfold", lane: "Chittagong → Hamburg", carrier: "Baltic Crest", mode: "ocean", progress: 100, status: "held", eta: "— customs", incidentId: "INC-3101" },
  { id: "HR-58226", equipment: "TGHU 618830-5", accountId: "polaris", lane: "Busan → Rotterdam", carrier: "Orient Star", mode: "ocean", progress: 41, status: "on_track", eta: "19 Dec 07:00" },
  { id: "HR-58302", equipment: "Trailer RK-2207", accountId: "velora", lane: "Rotterdam → Basel", carrier: "Rhein Kühltrans", mode: "road", progress: 35, status: "at_risk", eta: "5 Dec 07:30" },
  { id: "HR-57790", equipment: "Trailer GF-0912", accountId: "greenleaf", lane: "Valencia → Lyon", carrier: "Iberia Frío", mode: "road", progress: 66, status: "silent", eta: "3 Dec 22:00", incidentId: "INC-3093" },
  { id: "HR-58251", equipment: "Trailer CL-4410", accountId: "casalumen", lane: "Milan → Munich", carrier: "Alpina Trasporti", mode: "road", progress: 80, status: "on_track", eta: "3 Dec 18:15" },
  { id: "HR-58140", equipment: "AWB 176-55102284", accountId: "kestrel", lane: "Singapore → Amsterdam", carrier: "SkyBridge Cargo", mode: "air_rail", progress: 52, status: "on_track", eta: "4 Dec 06:40" },
  { id: "HR-57901", equipment: "Wagon 31 51 4950", accountId: "nordwind", lane: "Gdańsk → Duisburg", carrier: "PolRail Intermodal", mode: "air_rail", progress: 18, status: "delayed", eta: "6 Dec 14:00", incidentId: "INC-3098" },
];
export const shipmentCounts: Record<ShipmentStatus, number> = { on_track: 1104, at_risk: 96, delayed: 58, held: 19, silent: 9, delivered: 0 };
export const shipmentModeTotals = { ocean: 612, road: 488, air_rail: 186 };

// ---------- Decisions ----------
export type Decision = { incidentId: string; title: string; account: string; cost: number | null; effect?: string; severity: Severity; ownerId: string | null; footer: string; stage: DecisionStage };
export const decisions: Decision[] = [
  { incidentId: "INC-3112", title: "Reefer power loss", account: "Velora Pharma · Maasvlakte", cost: null, effect: "3 options ready", severity: "critical", ownerId: "av", footer: "Breach in 3 h 12 m", stage: "choose" },
  { incidentId: "INC-3095", title: "Missing EUR.1 certificate", account: "Juniper Toys · Felixstowe", cost: null, effect: "2 options ready", severity: "high", ownerId: null, footer: "No owner yet", stage: "choose" },
  { incidentId: "INC-3093", title: "Tracking silent 6 h", account: "Greenleaf Grocers · Lyon", cost: null, effect: "1 option ready", severity: "medium", ownerId: "km", footer: "1 d 6 h left", stage: "choose" },
  { incidentId: "INC-3104", title: "Air uplift Antwerp → Osaka", account: "Okami Electronics", cost: 3950, effect: "Arrives 9 h earlier", severity: "high", ownerId: "lh", footer: "Waiting on Anika · 42 m", stage: "approval" },
  { incidentId: "INC-3106", title: "Re-book on MV Solenne", account: "Kestrel Medical", cost: 6200, effect: "Arrives 1 d earlier", severity: "critical", ownerId: "mb", footer: "Waiting on Jonas · 1 h 10 m", stage: "approval" },
  { incidentId: "INC-3100", title: "Truck from Harwich instead", account: "Casa Lumen Furniture", cost: 880, effect: "Arrives 6 h earlier", severity: "high", ownerId: "tw", footer: "Approved by Jonas", stage: "ready" },
  { incidentId: "INC-3109", title: "Swap to pre-cooled trailer", account: "Tavira Foods", cost: 1640, effect: "Arrives 4 h earlier", severity: "critical", ownerId: "tw", footer: "Approved by Anika", stage: "ready" },
  { incidentId: "INC-3097", title: "Borrow 6 chassis from Waalhaven", account: "Polaris Auto Parts", cost: 1120, effect: "Running 2 h", severity: "high", ownerId: "sa", footer: "2 of 6 delivered", stage: "running" },
  { incidentId: "INC-3098", title: "Switch to road for last leg", account: "Nordwind Turbine Parts", cost: 2300, effect: "Running 5 h", severity: "medium", ownerId: "mb", footer: "Truck at Poznań", stage: "running" },
  { incidentId: "INC-3090", title: "Re-wrap and re-deliver", account: "Casa Lumen Furniture", cost: 1150, effect: "5 h earlier", severity: "medium", ownerId: "sa", footer: "Closed 12:10", stage: "done" },
  { incidentId: "INC-3071", title: "Split across two vessels", account: "Okami Electronics", cost: 2480, effect: "On time", severity: "high", ownerId: "lh", footer: "Closed yesterday", stage: "done" },
];
export const decisionStageCounts: Record<DecisionStage, number> = { choose: 3, approval: 2, ready: 2, running: 4, done: 21 };
export const decisionStats = { waitingForYou: 1, waitingValue: 3950, committedWeek: 18420, budget: 30000, hoursWonBack: 146, commitmentsSaved: 17, finished: 21 };

// ---------- Pulse ----------
export const briefing = "Storm Elin is slowing berth operations at Felixstowe and Rotterdam. 6 of today’s 27 incidents trace back to it, and 3 accounts (Velora Pharma, Tavira Foods, Okami Electronics) could miss delivery commitments before midnight. One critical incident still has no owner.";
export const hubHealth = [
  { hubId: "felixstowe", label: "+9 h · 7 incidents", pct: 92, tone: "red" as Tone },
  { hubId: "rotterdam", label: "+6 h · 5 incidents", pct: 70, tone: "orange" as Tone },
  { hubId: "antwerp", label: "+3 h · 4 incidents", pct: 44, tone: "orange" as Tone },
  { hubId: "hamburg", label: "+1 h · 2 incidents", pct: 22, tone: "green" as Tone },
  { hubId: "singapore", label: "On normal · 1 incident", pct: 8, tone: "green" as Tone },
];
export const myQueue = [
  { tone: "purple" as Tone, title: "Approve air uplift for INC-3104", detail: "€3,950 · above your €2,500 limit, sent by Lena" },
  { tone: "orange" as Tone, title: "Send customs docs for INC-3101", detail: "Broker asked for a commercial invoice · due 16:00" },
  { tone: "blue" as Tone, title: "Update Brightfold Apparel", detail: "Last message 26 h ago" },
];
export const causesThisWeek = [
  { cause: "Port congestion", count: 31 }, { cause: "Weather", count: 23 }, { cause: "Customs & documents", count: 18 },
  { cause: "Cold-chain alarms", count: 12 }, { cause: "Labour action", count: 8 },
];
export const liveActivity = [
  { who: "Driftwatch", personId: null, text: "opened INC-3112 — reefer unit RU-4471 lost shore power at Maasvlakte", time: "14:12" },
  { who: "Lena Hoffmann", personId: "lh", text: "asked for approval on an air uplift for INC-3104", time: "13:58" },
  { who: "Tomasz Wójcik", personId: "tw", text: "messaged Tavira Foods with a new ETA of 4 Dec, 09:30", time: "13:41" },
  { who: "Marco Bianchi", personId: "mb", text: "moved INC-3098 to Recovering", time: "13:20" },
];

// ---------- Insights (30 days, 3 Nov – 2 Dec) ----------
export const insightsKpis = { incidents: 812, incidentsChange: "+14% vs. previous 30 days", medianFix: "6 h 40 m", medianFixChange: "−52 min", commitmentsKept: 96.3, deliveries: 9420, spend: 71900, perIncident: 88 };
export const incidentsPerDay = [18,22,19,25,21,14,12,24,27,23,26,30,17,15,28,31,29,34,38,20,18,33,36,41,44,39,25,22,37,42]
  .map((v, i) => ({ day: i + 1, value: v, storm: i >= 23 }));
export const incidentsByOrigin = [
  { place: "Felixstowe", count: 184, tone: "red" as Tone }, { place: "Rotterdam", count: 161, tone: "orange" as Tone }, { place: "Antwerp", count: 122, tone: "orange" as Tone },
  { place: "Hamburg", count: 96, tone: "blue" as Tone }, { place: "On the road", count: 142, tone: "blue" as Tone }, { place: "Other hubs", count: 107, tone: "blue" as Tone },
];
export const fixBySeverity = [
  { severity: "critical" as Severity, count: 38, median: "2 h 50 m", withinTarget: "89%" },
  { severity: "high" as Severity, count: 214, median: "5 h 30 m", withinTarget: "92%" },
  { severity: "medium" as Severity, count: 371, median: "7 h 10 m", withinTarget: "95%" },
  { severity: "low" as Severity, count: 189, median: "11 h 05 m", withinTarget: "97%" },
];
export const accountsHitHardest = [
  { account: "Okami Electronics", incidents: 64, kept: "95.6%", credits: "€3,500" },
  { account: "Tavira Foods", incidents: 58, kept: "94.8%", credits: "€2,000" },
  { account: "Brightfold Apparel", incidents: 51, kept: "93.9%", credits: "€1,500" },
  { account: "Velora Pharma", incidents: 33, kept: "97.1%", credits: "€1,000" },
];

// ---------- Ledger ----------
export const ledger = [
  { id: "lg_7Hq2Xd04", when: "3 Dec, 14:52", personId: "av", action: "Sent account update", type: "Message", tone: "blue" as Tone, target: "INC-3112", change: "—", source: "Web app" },
  { id: "lg_7Hq2Xc98", when: "3 Dec, 14:44", personId: "av", action: "Ran playbook", type: "Decision", tone: "purple" as Tone, target: "INC-3112", change: "→ Playbook A · €1,250", source: "Web app" },
  { id: "lg_7Hq2Xc91", when: "3 Dec, 14:40", personId: "av", action: "Took ownership", type: "Incident", tone: "orange" as Tone, target: "INC-3112", change: "Unassigned → Anika de Vries", source: "Web app", before: "Unassigned", after: "Anika de Vries", hash: "9f3a…c217", prev: "41be…08d9" },
  { id: "lg_7Hq2Xc77", when: "3 Dec, 14:12", personId: null, action: "Opened incident", type: "Incident", tone: "orange" as Tone, target: "INC-3112", change: "Severity Critical", source: "Automatic" },
  { id: "lg_7Hq2Xc60", when: "3 Dec, 13:58", personId: "lh", action: "Requested approval", type: "Decision", tone: "purple" as Tone, target: "INC-3104", change: "Air uplift · €3,950", source: "Web app" },
  { id: "lg_7Hq2Xc52", when: "3 Dec, 13:41", personId: "tw", action: "Sent account update", type: "Message", tone: "blue" as Tone, target: "INC-3109", change: "New ETA 4 Dec, 09:30", source: "Mobile" },
  { id: "lg_7Hq2Xc40", when: "3 Dec, 13:20", personId: "mb", action: "Changed status", type: "Incident", tone: "orange" as Tone, target: "INC-3098", change: "Working on it → Recovering", source: "Web app" },
  { id: "lg_7Hq2Xc12", when: "3 Dec, 12:10", personId: "sa", action: "Closed incident", type: "Incident", tone: "orange" as Tone, target: "INC-3090", change: "On time · €1,150", source: "Web app" },
  { id: "lg_7Hq2Xb88", when: "3 Dec, 11:02", personId: "jb", action: "Changed rule", type: "Settings", tone: "grey" as Tone, target: "Reefer alarm rule", change: "20 → 15 minutes", source: "Web app" },
  { id: "lg_7Hq2Xb61", when: "3 Dec, 09:47", personId: null, action: "Raised severity", type: "Incident", tone: "orange" as Tone, target: "INC-3106", change: "High → Critical", source: "Automatic" },
  { id: "lg_7Hq2Xb30", when: "3 Dec, 08:15", personId: "em", action: "Added contact", type: "Account", tone: "green" as Tone, target: "Velora Pharma", change: "Clara Duarte", source: "Web app" },
];

// ---------- Settings ----------
export const detectionRules = [
  { id: "r1", on: true, parts: ["When a reefer is ", { b: "off power" }, " for more than ", { chip: "15 minutes" }, " on ", { chip: "pharma or food" }, " cargo, open a ", { sev: "critical" }, " incident"], meta: ["Fired 38× this month", "Edited by Jonas Berg, today"] },
  { id: "r2", on: true, parts: ["When the new ETA is more than ", { chip: "2 hours" }, " past the delivery commitment, open a ", { sev: "high" }, " incident"], meta: ["Fired 412× this month"] },
  { id: "r3", on: true, parts: ["When tracking goes silent for ", { chip: "4 hours" }, " on ", { chip: "any mode" }, ", open a ", { sev: "medium" }, " incident"], meta: ["Fired 96× this month"] },
  { id: "r4", on: true, parts: ["When customs places a ", { b: "hold" }, " on a shipment for a ", { chip: "key account" }, ", open a ", { sev: "high" }, " incident"], meta: ["Fired 21× this month"] },
  { id: "r5", on: false, parts: ["When wind at a hub is forecast above ", { chip: "60 km/h" }, ", warn every shipment due there in ", { chip: "24 hours" }], meta: ["Paused"] },
] as const;
// Accent colours a workspace can pick for account emails (General settings). Data, not theme tokens.
export const emailAccents = [
  { id: "navy", label: "Navy", color: "#181b34" }, { id: "violet", label: "Violet", color: "#6161ff" }, { id: "blue", label: "Blue", color: "#0073ea" },
  { id: "green", label: "Green", color: "#00854d" }, { id: "red", label: "Red", color: "#df2f4a" }, { id: "amber", label: "Amber", color: "#fdab3d" },
];
export const spendingLimits = [
  { role: "Coordinator", limit: "€1,000" }, { role: "Disruption Lead", limit: "€2,500" }, { role: "Operations Manager", limit: "€10,000" }, { role: "Admin", limit: "No limit" },
];
export const alertEvents = [
  { name: "Critical incident opened", detail: "Any hub, any account", inApp: true, email: true, push: true },
  { name: "Commitment at risk", detail: "ETA moves past the delivery slot", inApp: true, email: true, push: false },
  { name: "Assigned to you", detail: "Or a critical incident has no owner for 10 min", inApp: true, email: true, push: true },
  { name: "Approval needed", detail: "A playbook is above your spending limit", inApp: true, email: true, push: true },
  { name: "Escalated to you", detail: "Someone pulls you into an incident", inApp: true, email: true, push: false },
  { name: "Tracking silent", detail: "A carrier feed stops updating", inApp: true, email: false, push: false },
  { name: "Account replied", detail: "A customer answers one of your messages", inApp: true, email: false, push: true },
  { name: "Incident closed", detail: "On incidents you own or follow", inApp: true, email: false, push: false },
];
export const systems = [
  { abbr: "TMS", color: "#0073ea", name: "Harbor TMS", detail: "1,286 shipments · synced 4 min ago", state: { label: "Connected", tone: "green" as Tone }, action: "Sync now" },
  { abbr: "ERP", color: "#784bd1", name: "Ledgerline ERP", detail: "24 accounts · 3,180 orders · 18 min ago", state: { label: "Connected", tone: "green" as Tone }, action: "Sync now" },
  { abbr: "CRM", color: "#00a9ff", name: "Pipeworks CRM", detail: "71 contacts · token expired yesterday", state: { label: "Needs sign-in", tone: "orange" as Tone }, action: "Reconnect" },
];
export const feeds: { name: string; kind: string; type: string; updates: string; last: string; health: FeedHealth }[] = [
  { name: "Nordline", kind: "ocean carrier", type: "API", updates: "every 15 min", last: "2 min ago", health: "healthy" },
  { name: "Orient Star Lines", kind: "ocean carrier", type: "EDI 315", updates: "every 60 min", last: "38 min ago", health: "healthy" },
  { name: "ECT Delta terminal", kind: "Rotterdam", type: "API", updates: "live", last: "just now", health: "healthy" },
  { name: "Felixstowe port community", kind: "", type: "API", updates: "every 10 min", last: "1 h 05 m ago", health: "slow" },
  { name: "Rhein Kühltrans", kind: "road, reefer", type: "Telematics", updates: "every 5 min", last: "3 min ago", health: "healthy" },
  { name: "PolRail Intermodal", kind: "rail", type: "EDI 214", updates: "every 2 h", last: "7 h ago", health: "down" },
  { name: "ColdTrace loggers", kind: "412 sensors", type: "IoT", updates: "every 2 min", last: "just now", health: "healthy" },
];
export const roles = [
  { name: "Admin", strip: "#323338", text: "Everything, including people and billing", members: 1 },
  { name: "Ops Manager", strip: "var(--vivid-purple)", text: "Approves spend up to €10k, owns reporting", members: 1 },
  { name: "Disruption Lead", strip: "var(--primary)", text: "Runs the desk, sets rules, approves to €2.5k", members: 1 },
  { name: "Coordinator", strip: "var(--vivid-green)", text: "Owns incidents and runs playbooks", members: 6 },
  { name: "Account Manager", strip: "var(--vivid-orange)", text: "Talks to accounts, sees their incidents", members: 2 },
];
// true = Yes pill, false = —, string = value. Columns: Admin, Ops Manager, Disruption Lead, Coordinator, Account Manager
export const permissions: { group: string; rows: { name: string; detail: string; values: (boolean | string)[] }[] }[] = [
  { group: "Incidents", rows: [
    { name: "Log incidents", detail: "Open an incident on any shipment", values: [true, true, true, true, true] },
    { name: "Change severity", detail: "Raise or lower; the reason is recorded", values: [true, true, true, true, false] },
    { name: "Assign owners", detail: "Give or take ownership", values: [true, true, true, true, false] },
    { name: "Close incidents", detail: "Record cause, fix and outcome", values: [true, true, true, true, false] },
  ] },
  { group: "Decisions", rows: [
    { name: "Choose playbooks", detail: "Pick a recovery option", values: [true, true, true, true, false] },
    { name: "Approve spend", detail: "Up to the role’s limit", values: [true, true, true, "€1k", false] },
  ] },
  { group: "Accounts", rows: [
    { name: "Message accounts", detail: "Send updates from an incident", values: [true, true, true, true, true] },
    { name: "Edit contacts", detail: "Add or change account contacts", values: [true, true, false, false, true] },
  ] },
  { group: "Workspace", rows: [
    { name: "Change rules", detail: "Detection rules and limits", values: [true, true, true, false, false] },
    { name: "Manage people", detail: "Invite, change roles, remove", values: [true, false, false, false, false] },
  ] },
];

// ---------- Help ----------
export const lifecycle = [
  { n: 1, name: "Detect", text: "Feeds and rules open incidents for you", tone: "grey" as Tone },
  { n: 2, name: "Triage", text: "Severity from cargo, account and time left", tone: "grey" as Tone },
  { n: 3, name: "Own", text: "One owner; critical within 15 minutes", tone: "orange" as Tone },
  { n: 4, name: "Plan", text: "Compare playbooks; approve if over limit", tone: "purple" as Tone },
  { n: 5, name: "Notify", text: "Tell the account before they ask", tone: "blue" as Tone },
  { n: 6, name: "Close", text: "Cause, fix, outcome and cost", tone: "green" as Tone },
];
export const guides = [
  { title: "Getting started", text: "Your first shift on the disruption desk · 6 articles" },
  { title: "Severity and rules", text: "How Driftwatch decides what is urgent · 5 articles" },
  { title: "Playbooks and approvals", text: "Comparing options, spending limits · 7 articles" },
  { title: "Talking to accounts", text: "Templates, tone and contract timings · 4 articles" },
  { title: "Connections", text: "Carrier, terminal and sensor feeds · 8 articles" },
  { title: "Roles and access", text: "Who can do what, and why · 3 articles" },
];
export const systemStatus = [
  { name: "Web and mobile apps", label: "Working", tone: "green" as Tone },
  { name: "Carrier feeds", label: "Partly down", tone: "orange" as Tone },
  { name: "Alerts and email", label: "Working", tone: "green" as Tone },
];

// ---------- helpers ----------
export const personById = (id: string | null) => people.find((p) => p.id === id) ?? null;
export const accountById = (id: string) => accounts.find((a) => a.id === id)!;
export const hubById = (id: string) => hubs.find((h) => h.id === id)!;
export const eur = (n: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
