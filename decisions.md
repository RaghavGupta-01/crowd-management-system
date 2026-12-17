# Architectural & Engineering Decisions

## 1. Client-Side Login Validation
Added client-side validation for email format and password requirements before submitting login requests, paired with centralized token storage and auth state.

**Why:** Provides immediate field-level feedback to the user and avoids unnecessary failed network requests on malformed input.

---

## 2. Shared App Layout & Modular Page Architecture
Built a persistent application shell (fixed toggleable sidebar and top header with a scrollable main content area) and organized features into self-contained page modules (`Login`, `Overview`, `Crowd Entries`) with shared UI components.

**Why:** Keeps navigation, site switching, and the alerts trigger stable across route changes while keeping page-specific logic decoupled and easy to maintain.

---

## 3. Dedicated SVG Icon Components
Extracted all SVG icons into individual typed components under a single icons module instead of keeping inline `<svg>` markup inside page and layout files.

**Why:** Keeps UI components clean and readable, ensures consistent sizing/accessibility props, and makes icons trivial to reuse across the app.

---

## 4. Protected Routes & Error Boundary
Guarded authenticated routes behind a route-protection wrapper that redirects unauthenticated users to login, and added a dedicated route error boundary.

**Why:** Prevents protected views and data-fetching hooks from mounting without a valid session, and gives users a clean recovery path instead of an unhandled crash on unexpected errors.

---

## 5. TanStack Query for REST API Integration
Managed all REST API calls (sites, analytics, crowd entries) with TanStack Query on top of a shared HTTP client.

**Why:** Gives automatic request deduplication, caching, background refetching, and clean loading/error states without hand-rolling fetch state management.

---

## 6. Site-Timezone Calculations & Yesterday Baseline Caching
- All day and hour boundaries are calculated in the selected site's IANA timezone rather than the browser's local timezone.
- Yesterday's comparison window (for footfall and dwell time) is rounded down to the start of the current hour and cached indefinitely (`staleTime: Infinity`), while preserving the previous value during hour rollovers.
- Today's and yesterday's occupancy trends are fetched in a single 48-hour request and split by date, comparing matching hour-of-day buckets.

**Why:** Ensures site metrics remain accurate regardless of where the operator is located, avoids redundant baseline refetches on every page navigation, prevents skeleton flashes when the hour changes, and cuts occupancy API calls in half.

---

## 7. Recharts for Analytics Visualizations
Chose Recharts for the occupancy area chart, demographics trend chart, and gender split donut chart.

**Why:** Offers composable React components with custom tooltips, gradient fills, numeric time scales, and built-in reference lines needed for live indicators.

---

## 8. Paginated Crowd Entries Table
Implemented server-side pagination (10 rows per page) for the crowd entries table while keeping the previous page's data visible during page transitions.

**Why:** Keeps table rendering fast as daily entries grow and prevents jarring layout resets when navigating between pages.

---

## 9. Skeleton Shimmer Loading States Across Both Pages
Used sized shimmer placeholders across both the Overview page (KPI cards and charts) and the Crowd Entries page (table rows) instead of generic spinners and loading text.

**Why:** Preserves exact page geometry while data loads to prevent layout shift and gives immediate visual context of the UI structure.

---

## 10. Real-Time Socket.IO Connection & Alerts Panel
Established an authenticated WebSocket connection to stream `alert` events into a slide-over alerts panel with unread badge tracking, capped at the 50 most recent alerts in memory.

**Why:** Surfaces live entry/exit activity and severity levels immediately without polling, while capping the list bounds memory growth during long sessions.

---

## 11. Live Occupancy & Gender Demographics from Socket Events
- Live occupancy counts and gender breakdowns from `live_occupancy` events update the KPI card, donut chart, and area charts in real time.
- Both area charts plot live points on a continuous numeric time axis with a dashed `LIVE` indicator and a 2-hour lookahead range on the X-axis.
- The demographics donut chart switches to the live crowd gender split once socket data arrives, falling back to the REST summary beforehand.

**Why:** A continuous time axis places live updates at their exact timestamp instead of distorting hourly spacing, and using live gender counts makes the donut chart reflect who is currently in the venue.

---

## 12. Throttled Query Invalidation on `alert` Events
Instead of polling footfall and crowd entries on a fixed timer, incoming `alert` events trigger a 5-second trailing invalidation for today's footfall and entries queries for that site.

**Why:** Eliminates wasted requests when a venue is idle, protects read-heavy endpoints during bursts of entries/exits, preserves cached yesterday baselines, and relies on TanStack Query to refetch only the currently active site and mounted page.

---

## 13. Conditional 60s Polling Fallback on Socket Disconnection
Configured today's analytics queries and the crowd entries table to automatically poll every 60 seconds only when the Socket.IO connection is down, disabling polling whenever the socket is connected.

**Why:** Avoids unnecessary background polling during normal real-time operation while guaranteeing the dashboard and entries table stay up to date if the WebSocket connection drops.
