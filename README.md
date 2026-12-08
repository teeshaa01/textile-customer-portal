# SuratTex Mills – B2B Textile Customer Portal

A React-based B2B portal for a textile manufacturing unit in Surat, Gujarat. Customers can log in, submit textile-related requests, view request history, track statuses, and manage their profiles.

## Features
- Customer login and protected routes
- Dashboard with request statistics
- Multi-step request form with validation
- Search, filter and sort request history
- Request details with status timeline
- Customer profile management
- Loading, error and empty states
- Local demo mode with sample data
- Component testing

## Tech Stack
React 18, Vite, JavaScript, React Router, Context API, Axios, Tailwind CSS, React Hook Form, Vitest, React Testing Library.

## Getting Started

```bash
git clone <repository-url>
cd textile-customer-portal
npm install
npm run dev
```

## Demo Login

Email: `demo.customer@example.com`

Password: `DemoPass@123`

The application currently uses a local mock API with fictional sample data. No live backend is connected.

## Testing

```bash
npm test
```

## Production Build

```bash
npm run build
```

## Important Note

This project implements the React frontend with a configurable API integration layer and local demo mode. MongoDB aggregation pipelines require a backend and are not implemented in this frontend-only project.
