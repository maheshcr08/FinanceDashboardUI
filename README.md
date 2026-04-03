# Finance Dashboard

A responsive React dashboard for reviewing balances, transactions, spending patterns, and simple insights. It uses **mock data**, **local persistence**, and a **frontend-only role switch** (Viewer vs Admin) to demonstrate how the UI adapts without a real backend.

## Features

- **Overview**: Summary cards (balance, income, expenses), balance trend chart, and expense breakdown by category.
- **Transactions**: Sortable table (date / amount), search, filters by type and category, empty states when there is no data or no filter matches.
- **Roles**: **Viewer** — read-only. **Admin** — add, edit, and delete transactions via a modal form.
- **Insights**: Highest spending category, month-over-month expense comparison, and a short savings-rate observation.
- **State**: [Zustand](https://github.com/pmndrs/zustand) with the `persist` middleware — transactions, role, theme, and filter preferences survive reloads (`localStorage`).
- **Mock API**: “Mock sync” simulates a delayed fetch and replaces the list with a fresh demo dataset.
- **Export**: Download transactions as **CSV** or **JSON**.
- **Dark mode**: Toggle in the header (class-based `dark` on `<html>`).

## Tech stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [Recharts](https://recharts.org/) for charts
- [date-fns](https://date-fns.org/) for date math

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # serve dist locally
```

## Project layout

| Path | Purpose |
|------|---------|
| `src/store/useFinanceStore.ts` | App state, persistence, mock sync |
| `src/api/mockClient.ts` | Simulated network delay + demo payload |
| `src/data/seed.ts` | Default transaction seed |
| `src/lib/aggregates.ts` | Totals, trends, insights helpers |
| `src/lib/filters.ts` | Search / filter / sort for the table |
| `src/components/` | Layout, dashboard, transactions, insights |

## Notes

- **Reset demo** restores the built-in seed; **Mock sync** reloads the same shape of data after a short delay (useful to demo loading and “API” integration).
- RBAC is **not** enforced on a server — switching role only changes what the UI exposes.
