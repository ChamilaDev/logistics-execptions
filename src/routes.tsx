import type { ComponentType } from "react"
import { createBrowserRouter } from "react-router-dom"

import { AppShell } from "@/components/layout/AppShell"
import { SettingsLayout } from "@/components/layout/SettingsLayout"
import { requireSignIn } from "@/lib/session"

/** Lazy-load a page module and pick its component (one chunk per screen). */
function page<M>(load: () => Promise<M>, pick: (module: M) => ComponentType) {
  return async () => ({ Component: pick(await load()) })
}

const incidentTabs = () => import("@/features/incidents/IncidentTabs")
const accountTabs = () => import("@/features/accounts/AccountTabs")

export const router = createBrowserRouter([
  {
    path: "/login",
    lazy: page(
      () => import("@/features/auth/LoginPage"),
      (m) => m.LoginPage,
    ),
  },
  {
    path: "/kit",
    lazy: page(
      () => import("@/features/kit/KitPage"),
      (m) => m.KitPage,
    ),
  },
  {
    element: <AppShell />,
    loader: requireSignIn,
    children: [
      {
        index: true,
        lazy: page(
          () => import("@/features/pulse/PulsePage"),
          (m) => m.PulsePage,
        ),
      },
      {
        path: "incidents",
        lazy: page(
          () => import("@/features/incidents/IncidentsPage"),
          (m) => m.IncidentsPage,
        ),
      },
      {
        path: "incidents/:id",
        lazy: page(
          () => import("@/features/incidents/IncidentLayout"),
          (m) => m.IncidentLayout,
        ),
        children: [
          { index: true, lazy: page(incidentTabs, (m) => m.IncidentTimelinePage) },
          { path: "playbooks", lazy: page(incidentTabs, (m) => m.IncidentPlaybooksPage) },
          { path: "updates", lazy: page(incidentTabs, (m) => m.IncidentUpdatesPage) },
          { path: "close", lazy: page(incidentTabs, (m) => m.IncidentClosePage) },
        ],
      },
      {
        path: "shipments",
        lazy: page(
          () => import("@/features/shipments/ShipmentsPage"),
          (m) => m.ShipmentsPage,
        ),
      },
      {
        path: "network",
        lazy: page(
          () => import("@/features/network/NetworkPage"),
          (m) => m.NetworkPage,
        ),
      },
      {
        path: "accounts",
        lazy: page(
          () => import("@/features/accounts/AccountsPage"),
          (m) => m.AccountsPage,
        ),
      },
      {
        path: "accounts/:id",
        lazy: page(
          () => import("@/features/accounts/AccountLayout"),
          (m) => m.AccountLayout,
        ),
        children: [
          { index: true, lazy: page(accountTabs, (m) => m.AccountOverviewPage) },
          { path: "shipments", lazy: page(accountTabs, (m) => m.AccountShipmentsPage) },
          { path: "incidents", lazy: page(accountTabs, (m) => m.AccountIncidentsPage) },
          { path: "contacts", lazy: page(accountTabs, (m) => m.AccountContactsPage) },
          { path: "contract", lazy: page(accountTabs, (m) => m.AccountContractPage) },
        ],
      },
      {
        path: "decisions",
        lazy: page(
          () => import("@/features/decisions/DecisionsPage"),
          (m) => m.DecisionsPage,
        ),
      },
      {
        path: "insights",
        lazy: page(
          () => import("@/features/insights/InsightsPage"),
          (m) => m.InsightsPage,
        ),
      },
      {
        path: "ledger",
        lazy: page(
          () => import("@/features/ledger/LedgerPage"),
          (m) => m.LedgerPage,
        ),
      },
      {
        path: "settings",
        element: <SettingsLayout />,
        children: [
          {
            index: true,
            lazy: page(
              () => import("@/features/settings/SettingsGeneralPage"),
              (m) => m.SettingsGeneralPage,
            ),
          },
          {
            path: "rules",
            lazy: page(
              () => import("@/features/settings/SettingsRulesPage"),
              (m) => m.SettingsRulesPage,
            ),
          },
          {
            path: "alerts",
            lazy: page(
              () => import("@/features/settings/SettingsAlertsPage"),
              (m) => m.SettingsAlertsPage,
            ),
          },
          {
            path: "connections",
            lazy: page(
              () => import("@/features/settings/SettingsConnectionsPage"),
              (m) => m.SettingsConnectionsPage,
            ),
          },
          {
            path: "team",
            lazy: page(
              () => import("@/features/settings/SettingsTeamPage"),
              (m) => m.SettingsTeamPage,
            ),
          },
          {
            path: "roles",
            lazy: page(
              () => import("@/features/settings/SettingsRolesPage"),
              (m) => m.SettingsRolesPage,
            ),
          },
        ],
      },
      {
        path: "help",
        lazy: page(
          () => import("@/features/help/HelpPage"),
          (m) => m.HelpPage,
        ),
      },
      {
        path: "*",
        lazy: page(
          () => import("@/features/errors/NotFoundPage"),
          (m) => m.NotFoundPage,
        ),
      },
    ],
  },
])
