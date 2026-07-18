# Cadence

![License](https://img.shields.io/badge/License-MIT-blue.svg) ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)

An open-source SaaS revenue operations dashboard UI built with React, Vite, and Tailwind CSS. Use it as a starter for MRR/NRR tracking, account health monitoring, and customer success pipelines.

![Cadence dashboard screenshot](docs/screenshot.png)

## Features

- KPI cards for core SaaS metrics (MRR, net revenue retention, active accounts, logo churn) with trend deltas and sparklines
- Revenue movement chart breaking down New / Expansion / Contraction / Churn across 7D/30D/90D/12M ranges
- Account health table with sortable columns and a detail drawer per account
- Signals feed for real-time account activity (signups, upgrades, downgrades, renewals, churn)
- Plan mix breakdown by tier (Starter, Growth, Scale, Enterprise)
- Cohort retention heatmap with monthly retention % by signup cohort
- Command palette (⌘K) for quick navigation between screens
- Pages for Pulse, Revenue, Accounts, Cohorts, Signals, Reports, and Settings
- Shared data contract in `src/lib/data.ts` — swap stubs for real API data without touching components

## Tech Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3.4
- Recharts for data visualization
- Framer Motion for animation
- React Router 6
- lucide-react icons

## Getting Started

Requirements: Node.js 18+ and npm

```
git clone https://github.com/WebDevAmey/cadence-dashboard.git
cd cadence-dashboard
npm install
npm run dev
```

Open the URL printed by Vite (default http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production to `dist/` |
| `npm run preview` | Preview the production build |

## Project Structure

```
├── index.html
├── src/
│   ├── main.tsx
│   ├── App.tsx                 # Shell + route definitions
│   ├── index.css               # Tailwind + design tokens
│   ├── lib/
│   │   ├── data.ts             # Shared mock data contract
│   │   └── utils.ts
│   ├── hooks/                  # useTheme, useCommandPalette, useReducedMotion
│   ├── components/             # Dashboard modules + UI primitives
│   ├── screens/                # Route-level screens
│   └── types/
├── docs/                       # Screenshot + design references
├── package.json
└── vite.config.ts
```

## Customizing data

All dashboard modules read from `src/lib/data.ts`. Replace the stub arrays/objects with API responses and leave component signatures unchanged.

## Contributing

Fork, branch, and open a pull request — keep components prop-driven and data centralized in `src/lib/data.ts`.

## License

Released under the MIT License.
