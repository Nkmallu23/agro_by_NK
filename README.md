# AgroGuide — AI Crop Pest & Disease Smart Scanner (EN / ಕನ್ನಡ)

AgroGuide is a bilingual (**English & Kannada**) agricultural advisory and AI crop diagnostic platform built for Karnataka and Indian farmers. It combines a 75-crop reference catalog, CIBRC-aligned pesticide safety database, organic & IPM practices, and a **10-stage Hybrid AI Smart Scanner** supporting up to **4 photographic perspectives**.

---

## Key Features

- **75-Crop Bilingual Catalog (`/crops`):** Cereals, millets, pulses, oilseeds, vegetables, fruits, spices, and commercial crops with Kannada and English search.
- **Smart Scanner 2.5 (`/scanner`):**
  - Supports **4 agricultural categories:** `PLANT`, `SOIL`, `FERTILIZER_PRODUCT`, and `SEED`.
  - **4-Perspective Multi-Image Capture:** `Leaf Close-Up`, `Leaf Underside`, `Whole Plant Canopy`, and `Stem / Fruit / Crown` with cross-angle synthesis.
  - **Mobile Camera Ready:** Front/rear camera switching (`facingMode`), gallery uploads, and client-side image compression.
  - **Strict Agricultural Safety Gates:** Suppresses chemical pesticide recommendations on healthy foliage, uncertain/blurry images, non-agricultural subjects, and unverified AI observational findings.
- **Pesticide Advisory (`/pesticide-advisory`):** Stage-specific pest/disease profiles with CIBRC active ingredients, dosages, PHI, REI, and mandatory PPE precautions.
- **AI Farmer Assistant (`/assistant`):** Bilingual Q&A backed by local agricultural fallback and Gemini AI.

---

## Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS, Heroicons (`frontend/`)
- **Backend:** Node.js, Express (`backend/`)
- **AI Vision:** Google Gemini Multimodal API (`gemini-3.5-flash-lite` primary + `gemini-flash-lite-latest` fallback)

---

## Local Development Setup

### 1. Configure Environment
Copy `.env.example` to `backend/.env` and add your server-side `GEMINI_API_KEY`:
```bash
cp .env.example backend/.env
```

### 2. Install Dependencies
```bash
npm --prefix backend install
npm --prefix frontend install
```

### 3. Run Backend & Frontend
```bash
# Terminal 1: Backend API (port 5000)
node backend/server.js

# Terminal 2: Frontend Vite Dev Server (port 5173)
npm --prefix frontend run dev
```

Open `http://localhost:5173` in your browser.

---

## Testing & Verification

```bash
# Run core regression & Phase 9 hybrid/multi-image integration tests
node test-crop-pest-scanner.js
node test-crops-api.js
node test-crop-protection-api.js
node test-pesticide-advisory-system.js
node scratch/scientific_accuracy_audit_runner.js
node scratch/test_real_world_workflows.js
node scratch/test_phase9_integration.js

# Production build
npm --prefix frontend run build
```

---

## Deployment & Safety Notice

- See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for beginner-friendly GitHub upload and free/affordable cloud hosting instructions (Render / Vercel).
- See [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) before conducting supervised farmer pilot trials.
- **Agricultural Disclaimer:** AI observations are decision-support only and are **not** a substitute for confirmed diagnosis by a local Krishi Vigyan Kendra (KVK) or agricultural extension officer.
