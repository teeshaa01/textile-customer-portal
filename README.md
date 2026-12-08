# SuratTex Mills — B2B Textile Customer Portal

An enterprise-grade B2B Customer Portal built for a textile manufacturing unit based in **Surat, Gujarat**. Customers can securely authenticate, monitor request statistics on an operational dashboard, submit multi-step fabric & order requests, filter/search their request history, track live lifecycle milestones, and manage their business profile.

---

## Key Features

- **Authentication & Session Security**
  - Email & password login with React Hook Form validation, show/hide password toggle, loading states, and API error display.
  - Forgot Password recovery workflow (`/forgot-password`).
  - Persistent session restoration across page refreshes via `/auth/me` verification and automatic `401 Unauthorized` session-expiry handling.
  - Route guards (`ProtectedRoute` and `PublicRoute`) preventing unauthenticated access to portal pages and redirecting authenticated users away from login.
- **Customer Dashboard (`/dashboard`)**
  - Personalized welcome header with company context.
  - Live KPI cards (Total Requests, Pending Requests, In Progress, Completed Requests) driven by the `/requests/stats` API.
  - Recent Requests table with `StatusBadge` indicators, empty-state guidance, and quick access to request details.
- **Request Management (`/requests`)**
  - Dedicated request directory with debounced search by Request ID or subject, status filtering, request type filtering, date sorting, and pagination.
  - All filtering, sorting, and pagination parameters are passed to the backend API (`GET /requests`).
- **4-Step Textile Request Submission (`/requests/new`)**
  - **Step 1 — Request Information**: Request Type (`Product Inquiry`, `Sample Request`, `Order Modification`, `Quality Issue`, `General Inquiry`), Subject, Description.
  - **Step 2 — Product Information**: Product Name, Fabric Type, Quantity, Unit of Measurement, Required Delivery Date.
  - **Step 3 — Additional Information**: Multi-file supporting document upload (PDF, DOC, XLSX, CSV, PNG, JPG with size/count validation), Additional Notes, and Point-of-Contact details.
  - **Step 4 — Review & Submit**: Sectioned summary with inline "Edit" shortcuts back to any step, loading state during submission, toast notification, and automatic redirect to the newly created Request Details page.
- **Request Details & Status Timeline (`/requests/:id`)**
  - Full specification breakdown, attachments list, contact details, and a vertical `RequestTimeline` displaying the 5-stage lifecycle (`Request Submitted` → `Under Review` → `Approved / Rejected` → `In Progress` → `Completed`) with actual backend-confirmed timestamps and notes.
- **Customer Profile (`/profile`)**
  - Displays customer identity, GST identification, account tier, and registered address, with inline profile editing (`PUT /auth/profile`).
- **Configurable API & Local Demo Mode**
  - Driven by `VITE_API_BASE_URL` and `VITE_USE_MOCK_API`. Includes an Axios custom adapter (`src/services/mockAdapter.js`) so the portal runs immediately for evaluation without a separate server, and switches cleanly to a live Express + MongoDB backend via environment variables.

---

## Technology Stack

- **Framework**: React 18 + Vite 5
- **Routing**: React Router DOM v6
- **State Management**: React Context API (`AuthContext`, `ToastContext`)
- **HTTP Client**: Axios (centralized instance, interceptors, configurable mock adapter)
- **Styling**: Tailwind CSS 3 (enterprise white/slate surfaces with navy blue `#0F2942` and teal `#0D9488` accents)
- **Forms & Validation**: React Hook Form
- **Icons**: Lucide React
- **Testing**: Vitest + React Testing Library + `@testing-library/jest-dom` + `@testing-library/user-event`

---

## Project Structure

```text
src/
  components/
    common/        # ConfirmationModal, EmptyState, ErrorMessage, LoadingSpinner, StatusBadge, ToastNotification
    dashboard/     # DashboardCard
    forms/         # FormInput, FormSelect, MultiStepForm
    layout/        # AppLayout, Navbar, ProtectedRoute, PublicRoute, Sidebar
    requests/      # DataTable, RequestTimeline
  context/         # AuthContext, ToastContext
  hooks/           # useAuth, useDebounce, useToast
  pages/           # Login, ForgotPassword, Dashboard, MyRequests, CreateRequest, RequestDetails, Profile
  routes/          # AppRoutes
  services/        # api.js, authService.js, requestService.js, mockAdapter.js
  tests/           # Vitest + RTL test suites and setup
  utils/           # constants.js, formatters.js
```

---

## Installation & Running Locally

### 1. Clone and install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Available environment variables:

| Variable | Default | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | `http://localhost:5000/api` | Base URL of the backend REST API (no trailing slash). |
| `VITE_USE_MOCK_API` | `true` | Set to `true` to use the built-in local mock API adapter; set to `false` to connect to a live backend server. |

### 3. Start the development server

```bash
npm run dev
```

In **Demo API Mode** (`VITE_USE_MOCK_API=true`), you can sign in using the fictional demo B2B customer credentials shown on the Login screen:
- **Email**: `demo.customer@example.com`
- **Password**: `DemoPass@123`

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## Running Tests

Run the full Vitest + React Testing Library suite:

```bash
npm test
```

Watch mode during development:

```bash
npm run test:watch
```

Covered test scenarios:
1. Login form validation (required fields, email format, password length)
2. Successful login, session persistence, and dashboard redirect
3. Protected route access and authenticated redirect away from `/login`
4. Logout confirmation and session termination
5. Dashboard KPI rendering, recent requests table, and empty state
6. Multi-step form validation across steps
7. Request submission and redirect to request details
8. Request status timeline rendering (active, completed, upcoming, and rejected states without fabricated timestamps)
9. API error handling and retry recovery

---

## Mock Data & Demo API Mode

When `VITE_USE_MOCK_API` is not set to `"false"`, the Axios client in `src/services/api.js` routes requests through an in-browser custom adapter (`src/services/mockAdapter.js`) so all UI workflows can be evaluated without running a separate backend server.

- **Fictional Seed Data**: All seeded customer records (name `Aarav Mehta`, company `Sample Textile Buyers Pvt. Ltd.`, email `demo.customer@example.com`, phone `+91 90000 00001`, GST `24AAAAA0000A1Z5`, demo address) and the 6 sample textile requests (`REQ-2026-0028` through `REQ-2026-0043`) are purely synthetic demonstration data. No real customer PII or live credentials are included.
- **UI Indicators**: Both the Login page and the authenticated portal header/banner display a **Demo API Mode** indicator whenever mock mode is active.
- **Browser Persistence**: Changes made in Demo API Mode (new requests, profile updates) are saved in `localStorage` under `surattex_mock_db_v2`. Clearing `localStorage` resets the demo dataset to its initial state.
- **Limitations in Demo Mode**:
  - Dashboard KPI aggregations, search, filtering, sorting, and pagination are simulated in JavaScript inside `src/services/mockAdapter.js` rather than MongoDB aggregation pipelines.
  - File attachments store file metadata (`name`, `size`, `type`, `uploadedAt`) in `localStorage` rather than uploading binary files to object/disk storage.
  - Newly submitted requests remain at `Submitted` status with an initial timestamp; no automated background status progression or fabricated timestamps are generated.

---

## Backend API Contract

When connecting to a live Express + MongoDB backend (`VITE_USE_MOCK_API=false`), the frontend expects the following REST endpoints under `VITE_API_BASE_URL`:

| Method | Endpoint | Purpose | Notes / Expected Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Authenticate customer | `{ email, password }` → `{ token, user }` |
| `GET` | `/auth/me` | Verify active session | Bearer token → `{ user }` |
| `PUT` | `/auth/profile` | Update customer profile | `{ name, companyName, phone, gstNumber, address }` → `{ user, message }` |
| `POST` | `/auth/forgot-password` | Request password reset | `{ email }` → `{ message }` |
| `POST` | `/auth/logout` | Terminate session | Bearer token → `{ message }` |
| `GET` | `/requests/stats` | Dashboard KPIs (MongoDB aggregation) | `{ stats: { total, pending, inProgress, completed, rejected } }` |
| `GET` | `/requests` | List/filter/sort/paginate requests | Query: `search`, `status`, `type`, `sortBy`, `sortOrder`, `page`, `limit` → `{ requests, pagination }` |
| `GET` | `/requests/:id` | Fetch single request & timeline | `{ request }` including `statusHistory: [{ status, timestamp, note }]` |
| `POST` | `/requests` | Create new request | JSON or `multipart/form-data` (when files are attached) → `201 { request, message }` |

---

## Deployment (Vercel & Netlify)

SPA fallback rewrite configurations are pre-configured so direct navigation and page refreshes on routes like `/requests/REQ-2026-0041` work properly:
- **Vercel**: [`vercel.json`](./vercel.json) rewrites all routes to `/index.html`.
- **Netlify**: [`netlify.toml`](./netlify.toml) sets `npm run build`, publish directory `dist`, and `/* -> /index.html` (`200`).

Set `VITE_API_BASE_URL` and `VITE_USE_MOCK_API` in your Vercel/Netlify project environment settings before deploying.

---

## Screenshots

> Add screenshots of the deployed portal below before final submission:
> - **Login Page**: `docs/screenshots/login.png`
> - **Customer Dashboard**: `docs/screenshots/dashboard.png`
> - **My Requests Directory**: `docs/screenshots/my-requests.png`
> - **Multi-Step Request Form**: `docs/screenshots/create-request.png`
> - **Request Details & Status Timeline**: `docs/screenshots/request-details.png`
