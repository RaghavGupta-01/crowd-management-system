# Crowd Management System

A real-time venue analytics and crowd monitoring dashboard built with React, TypeScript, Tailwind CSS, TanStack Query, Recharts, and Socket.IO.

> Live URL: https://crowd-management-system-omega.vercel.app/
## Features

- **Authentication (`/login`):** Token-based operator sign-in with client-side validation, password visibility toggle, protected routes, and automatic session clearing on `401` / expired-token `403` responses.
- **Overview Dashboard (`/overview`):**
  - **Occupancy KPI Cards:** Live Occupancy, Today's Footfall, and Avg Dwell Time with yesterday percentage comparison indicators.
  - **Overall Occupancy Chart:** Hourly occupancy area chart with a live marker updated in real time via Socket.IO.
  - **Demographics:** Gender split donut chart (`Total Crowd`) and hourly Male vs. Female area chart.
- **Crowd Entries (`/crowd-entries`):** Paginated visitor entry/exit table (`Name`, `Sex`, `Entry`, `Exit`, `Dwell Time`) synced with URL query parameters (`?page=`).
- **Real-Time Updates (Socket.IO):**
  - `live_occupancy`: Updates the Live Occupancy metric and chart in real time per selected site.
  - `alert`: Streams entry/exit alerts into the slide-over Alerts panel.
- **Multi-Site Selector:** Fetches available venues (`/api/sites`) and scopes analytics, timezones, and logs to the selected site.

## Tech Stack

- **Framework:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS
- **Routing:** React Router (`react-router-dom`)
- **Data Fetching & Caching:** TanStack Query (`@tanstack/react-query`) + Axios
- **Charts:** Recharts
- **Real-Time:** `socket.io-client`
- **Linting:** `oxlint`

## Architectural Decisions

See [decisions.md](./decisions.md) for all the key architectural and engineering decisions.

## Repository Architecture

```text
src/
├── api/                  # Axios client + interceptors & endpoint modules (auth, sites, analytics, entries)
├── components/           # Shared UI components (PageHeader, Pagination, alerts/AlertsPanel & AlertCard)
├── context/              # React contexts & providers (AuthProvider, SiteProvider, SocketProvider)
├── hooks/                # Custom hooks (useLogin, useSites, useSite, useAnalytics, useEntries, useSocket)
├── icons/                # Custom SVG icon components
├── layouts/              # App shell (AppLayout, Header, Sidebar)
├── pages/
│   ├── Login/            # LoginPage, LoginForm, and login assets
│   ├── Overview/         # OverviewPage, OccupancyCards, OverallOccupancyChart, DemographicsCharts
│   └── CrowdEntries/     # CrowdEntriesPage and EntriesTable
├── routes/               # Router config, ProtectedRoute, RouteErrorBoundary, and page registry
├── types/                # TypeScript interfaces (auth, sites, analytics, entries, socket)
├── utils/                # Helpers (tokenStorage, authValidation, dateRange, formatters, trend)
├── index.css             # Tailwind CSS entry & theme font config
└── main.tsx              # App entry point (QueryClientProvider, AuthProvider, RouterProvider)
```

## Running Locally

### Prerequisites

- Node.js 18+ and npm

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://your-api-base-url
```

### 3. Start the development server

```bash
npm run dev
```

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build production assets (`vite build`) |
| `npm run lint` | Run `oxlint` across the codebase |
| `npm run preview` | Preview the production build locally |
