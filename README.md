<<<<<<< HEAD
﻿# SeatRight

A responsive child car-seat guide application with a React + Vite frontend and a Node.js/Express backend.

## What's included

- **Attractive homepage** — hero section with custom SVG illustration, Get Started CTA, safety highlights, and trust stats.
- **Navigation bar** — sticky, responsive navigation with active-section highlighting and a mobile drawer.
- **Child safety information** — four core rules plus an illustrated "anatomy of a safe ride" diagram.
- **Interactive stage guide** — tabbed walkthrough of infant, rear-facing convertible, forward-facing harness, and booster stages with custom seat illustrations and rules.
- **Seat Fit Finder** — POSTs your child's age, weight, and height to `/api/recommend` and returns a limit-based stage recommendation, direction, seat type, tips, and warnings. Optionally save child profiles for grow-with-me reminders.
- **Installation checklist** — 10 interactive checks grouped by phase, with progress saved locally and a 5-step vehicle belt-fit test.
- **FAQ accordion, CTA band, and footer** with a safety disclaimer.

## Project structure

```
Source-Code/
  client/   React + Vite frontend (src/components, src/seatright.css, src/api.js)
  server/   Express API (index.js, data/seatData.js)
scripts/
  dev.js    Launches API + Vite dev server together
```

## Getting started

```powershell
npm run install:all   # install frontend and backend dependencies (first time)
npm run dev           # API on http://localhost:5000, web on http://localhost:5173
```

### Production build (single port)

```powershell
npm run build
npm start             # serves both API and built frontend on http://localhost:5000
```

Set `PORT` to change the API port, or `VITE_API_URL` to point the frontend at a custom API URL.

## API endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/content` | Full guide content (hero, stats, stages, tips, features, checklist, FAQs) |
| GET | `/api/stages` | Car-seat stages |
| GET | `/api/tips` | Safety tips |
| POST | `/api/recommend` | `{ ageMonths, weightKg, heightCm }` → stage recommendation |
| GET | `/api/profiles` | Saved child profiles |
| POST | `/api/profiles` | Save a child profile (`name`, `ageMonths`, `weightKg`, `heightCm`) |
| DELETE | `/api/profiles/:id` | Delete a saved profile |

## Safety disclaimer

SeatRight provides general educational information and is not a substitute for the car seat manufacturer's instructions, your vehicle manual, local laws, or an in-person check by a certified Child Passenger Safety Technician (CPST).
=======
# test-2
>>>>>>> e9f68dd7a2d3059023650549bf10202bf65f91cb
