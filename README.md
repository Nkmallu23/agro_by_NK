# AgroGuide — Smart Farming & Pesticide Advisory System

A bilingual (**English & Kannada**) farming advisory platform supporting **75 Karnataka & Indian crops**, AI-assisted crop/soil/fertilizer/seed scanning, PPQS/CIBRC-audited spraying advisories, organic farming guides, weather advisories, and a conversational agricultural assistant.

## Project Structure

```text
agro_by_NK/
├── backend/              # Express API, agronomic datasets, & verified services
│   ├── data/             # Crops (75), pests (171), diseases, organic, verifiedLabels
│   ├── routes/           # REST API routes (/api/crops, /api/pesticides, /api/scanner, ...)
│   ├── services/         # Diagnostic, seed, fertilizer, spraying advisory & knowledge engines
│   ├── server.js         # Express entry point (port 5000)
│   ├── .env.example      # Backend environment template
│   └── package.json
├── frontend/             # Vite + React + Tailwind CSS frontend
│   ├── public/           # Static assets & educational slide images
│   ├── src/              # Pages, components, context, i18n (en.js / kn.js), config
│   ├── vercel.json       # Vercel /api proxy rewrites & SPA fallback
│   ├── vite.config.js    # Dev server (port 5173) & /api proxy to port 5000
│   └── package.json
├── docs/                 # Consolidated documentation
│   ├── DEPLOYMENT_GUIDE.md
│   ├── PRODUCTION_CHECKLIST.md
│   └── VALIDATION_REPORT.md
├── scripts/              # Maintenance & validation utilities
│   ├── check-i18n-parity.js
│   └── inspect-all-crops.js
├── tests/                # Consolidated regression & safety test suite
│   ├── fixtures/
│   ├── integration.test.js
│   ├── scanner-safety.test.js
│   ├── advisory-safety.test.js
│   ├── assistant.test.js
│   └── run-all.js
├── render.yaml           # Render backend deployment manifest
├── start-agroguide.bat   # Windows local dev launcher
└── package.json          # Root workspace scripts
```

## Quick Start

1. **Configure environment** (optional for live Gemini AI; never commit `.env`):
   - Copy `backend/.env.example` to `backend/.env` and set `GEMINI_API_KEY`.
2. **Install dependencies**:
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
3. **Run locally** (or double-click `start-agroguide.bat` on Windows):
   ```bash
   npm run start:backend
   npm run start:frontend
   ```
   Open **http://localhost:5173** in your browser.

## Verification & Build Commands

- `npm test` — Runs i18n parity check and all consolidated test suites (`integration`, `scanner-safety`, `advisory-safety`, `assistant`).
- `npm run check:i18n` — Verifies 100% key parity between `en.js` and `kn.js`.
- `npm run build:frontend` — Builds the production Vite bundle in `frontend/dist/`.

## Documentation

- [Deployment Guide](docs/DEPLOYMENT_GUIDE.md) — Render (backend) & Vercel (frontend) setup.
- [Production Checklist](docs/PRODUCTION_CHECKLIST.md) — Pre-deployment safety and environment checklist.
- [Validation Report](docs/VALIDATION_REPORT.md) — Consolidated audit, safety rules, and test coverage.
