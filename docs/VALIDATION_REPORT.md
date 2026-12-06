# AgroGuide — Validation & Safety Report

Consolidated from project specification, database enrichment, scanner implementation, and pre-deployment safety audits.

## 1. Agricultural Knowledge & Crop Coverage
- **Crops Supported**: **75** Karnataka & Indian crops across 8 categories (`cereals`, `millets`, `pulses`, `oilseeds`, `commercial`, `vegetables`, `fruits`, `spices`) in `backend/data/crops.js`.
- **Crop Protection Catalog**: **171** crop-specific pest, disease, and disorder profiles in `backend/data/pests/` and `backend/data/cropProtectionCatalog.js`.
- **Bilingual Localization**: **650** synchronized English (`frontend/src/i18n/en.js`) and Kannada (`frontend/src/i18n/kn.js`) translation keys verified via `npm run check:i18n`.

## 2. Smart Scanner & Safety Architecture
- **4 Specialized Categories**: `PLANT`, `SOIL`, `FERTILIZER_PRODUCT`, `SEED`.
- **Validation Gatekeeper**:
  - Rejects missing/invalid image payloads (`HTTP 400`).
  - Rejects non-agricultural subjects (`NON_AGRICULTURAL`) and ambiguous/blurry images (`UNCERTAIN` / `UNCLEAR_IMAGE`) without fabricating diagnoses.
  - Returns honest, localized Kannada & English infrastructure notices (`MISSING_CREDENTIALS`, `INVALID_CREDENTIALS`, `QUOTA_EXHAUSTED`, `VISION_TIMEOUT`, `PROVIDER_OVERLOAD`) when cloud vision is unavailable, preserving the preview and offering **Retry** or **Manual Seed Check**.
- **Seed Scanner Safety**:
  - Supports camera/gallery upload plus offline **Manual Seed Check** (`POST /api/scanner/seed-manual`).
  - Reports visible observations (`holes`, `powderyDebris`, `webbing`, `insects`, `discoloration`, `moldLikeGrowth`) and 4 structured sections (`A–D`) without confirming pest species or seed safety from photos alone.
  - Enforces strict separation between pre-sowing seed treatment and stored-grain pest control; restricted fumigants (e.g., `Aluminium Phosphide 56% Tablet`) show licensed professional referrals with zero DIY quantities or placement instructions.
- **Fertilizer Scanner Safety**:
  - Extracts packaging OCR and NPK grades without fabricating missing label fields or replacing Soil Health Card lab testing.

## 3. Spraying Advisory & PPQS/CIBRC Label Audit
- **4-Step Flow**: `Select crop → Select or describe pest/symptoms → Confirm intended use → View next steps`.
- **Strict Source Audit**:
  - Standing-crop, pre-sowing seed, and stored-grain labels in `backend/data/verifiedLabels.js` are verified directly against official PPQS/CIBRC Major Uses of Pesticides PDFs (`30.09.2026`), storing direct PDF URLs, exact page numbers, published doses/dilutions, and harvest waiting periods (PHI).
  - Out of `171` crop-specific targets across `75` crops, `20` targets across `16` standing crops (and `19` crops total including seed/storage) have directly PDF-audited label records; unsupported or uncertain selections display `"No verified spray option for this selection"` and link to field checks and IPM guidance.

## 4. Organic Farming Guide
- Features the user-controlled **Cattle Waste in Organic Farming** 3-slide guide (`frontend/public/images/slide-*.jpg`), upgraded **Compost Preparation** (NADEP & maturity indicators) and **Vermicompost Preparation** (15–20 day pre-composting before adding worms), and the **Cattle-Urine-Based Pest Management** crop–pest selector with exact NCONF / MANAGE / UAS Dharwad source links.

## 5. Automated Verification
- Run all consolidated checks with `npm test` (`node tests/run-all.js`):
  - `scripts/check-i18n-parity.js`
  - `tests/integration.test.js` (16 API endpoints)
  - `tests/scanner-safety.test.js` (gatekeeper, manual seed check, fumigation safety, fertilizer safety)
  - `tests/advisory-safety.test.js` (75 crops EN/KN, PDF-audited matches, pack comparison, separation rules)
  - `tests/assistant.test.js` (validation & Kannada support)
