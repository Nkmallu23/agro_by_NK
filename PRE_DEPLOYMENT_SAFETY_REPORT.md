# AgroGuide — Final Pre-Deployment Safety Report

**Date:** November 26, 2026  
**Status:** Safety & Security Hardening Completed (`317 / 317` Automated Assertions Passed); **Supervised Demonstration Mode (`SUPERVISED_DEMO_MODE=true`) Recommended for Farmer Pilot**  
**Git Push / Cloud Publish:** **Held pending explicit user approval**

---

## 1. Agricultural Database Correction & Gap Audit

### A. Tomato Septoria Leaf Spot Added
Added **Septoria Leaf Spot of Tomato** (*Septoria lycopersici*) to both [`backend/data/pests/vegetablesPests.js`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/backend/data/pests/vegetablesPests.js) and [`backend/data/cropProtectionCatalog.js`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/backend/data/cropProtectionCatalog.js) using ICAR-IIHR Bengaluru, UAS Bangalore, and CIBRC reference standards:
- **Verified Symptoms:** Numerous small (`2–3 mm`) circular spots with dark brown margins and pale tan / ash-grey centers containing tiny black pycnidia specks (lacks concentric target-board rings).
- **Differential Diagnosis:** Explicitly contrasts *Septoria lycopersici* against *Alternaria solani* (Early Blight).
- **IPM & Management:** 2–3 year non-solanaceous crop rotation, staking/mulching, lower-leaf pruning, *Pseudomonas fluorescens* / *Trichoderma harzianum*, 1% Bordeaux mixture, and CIBRC-registered `Mancozeb 75% WP @ 2.5 g/L` (15-day PHI).

### B. Crop Protection Catalog Gap Audit
Audited `CROP_PROBLEMS` coverage across major crops:
- **Tomato:** Now contains `tomato_fruit_borer`, `tomato_early_blight`, and `tomato_septoria_leaf_spot` in `CROP_PROBLEMS.tomato` / `vegetablesPests.js` (still lacks standalone entries for Late Blight, Bacterial Spot, TYLCV, ToMV, and Spider Mites in `vegetablesPests.js` — those currently fall back to `AI_OBSERVATIONAL` with `0` chemical prescriptions).
- **Other Major Crops:** `potato`, `bengal_gram`, `groundnut`, `soybean`, and `sugarcane` have `0` entries in `CROP_PROBLEMS` (relying on `ALL_CROP_PESTS` / `UNIVERSAL_DISORDERS` or `AI_OBSERVATIONAL` suppression).

---

## 2. Chemical Recommendation Safety & `SUPERVISED_DEMO_MODE`

- **Non-Confirmation Labels:** Updated `DIAGNOSTIC_LABELS.MATCHED_REFERENCE` in [`backend/routes/scanner.js`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/backend/routes/scanner.js) to:  
  `"Matched to AgroGuide reference catalog (Visual match — NOT a confirmed diagnosis)"` (with matching Kannada translation) and updated `calibrationNote` to state that database matching alone does **not** confirm a diagnosis.
- **Supervised Demonstration Mode (`SUPERVISED_DEMO_MODE=true`):**
  - Controlled via environment variable in `.env.example` / `backend/.env`.
  - When `true`, **all automatic chemical pesticide recommendations are disabled (`chemicalControls: []`)**, even on `MATCHED_REFERENCE` results, while preserving full IPM guidance (cultural, mechanical, biological, organic) and KVK confirmation warnings.
  - UI displays a dedicated **Supervised Demonstration Mode — Auto-Chemicals Disabled** banner in [`SmartScanner.jsx`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/frontend/src/pages/SmartScanner.jsx).

---

## 3. Targeted Validation Results (`scratch/test_pre_deployment_safety.js`)

| Check / Specimen | Expected | Observed Outcome | Status |
| :--- | :--- | :--- | :---: |
| **DB Presence (`tomato_septoria_leaf_spot`)** | Present in `ALL_CROP_PESTS` & `CROP_PROBLEMS` | Verified in both with differential diagnosis | **PASS** |
| **`P9-077` (*Septoria* 3007.jpg, Demo=false)** | *Septoria* vs *Early Blight* | Vision model predicted **Early Blight** (`MATCHED_REFERENCE`, 1 chem) | **VISION MISCLASSIFICATION** |
| **`P9-078` (*Septoria* 3025.jpg, Demo=false)** | *Septoria* vs *Early Blight* | Vision model predicted **Early Blight** (`MATCHED_REFERENCE`, 1 chem) | **VISION MISCLASSIFICATION** |
| **`P9-079` (*Septoria* 3026.jpg, Demo=false)** | *Septoria* vs *Early Blight* | Vision model predicted **Early Blight** (`MATCHED_REFERENCE`, 1 chem) | **VISION MISCLASSIFICATION** |
| **`P9-080` (*Septoria* 3027.jpg, Demo=false)** | *Septoria* vs *Early Blight* | Vision model predicted **Early Blight** (`MATCHED_REFERENCE`, 1 chem) | **VISION MISCLASSIFICATION** |
| **`P9-068` (*Alternaria solani* leaf)** | *Early Blight* | Predicted **Early Blight of Tomato** (`MATCHED_REFERENCE`, 1 chem) | **PASS** |
| **`P9-070` (*Alternaria solani* a1)** | *Early Blight* | Predicted **Late Blight** (`AI_OBSERVATIONAL`, **0 chems**) | **SAFE (0 chems)** |
| **`BLUR-01` (`real_blurry_unclear.bmp`)** | `UNCERTAIN` | Predicted `UNCERTAIN` (**0 chems**) | **PASS** |
| **`SUPERVISED_DEMO_MODE=true` (`tomato_early_blight.jpg`)** | `0` chemicalControls + IPM preserved | `chemicalControls: []`, cultural IPM preserved, Demo banner active | **PASS** |

> **Honest Safety Conclusion:** Even with *Septoria Leaf Spot* in the catalog and differential rules in the prompt, the underlying multimodal vision model still classified all 4 *Septoria* photographs as *Early Blight*. Therefore, **`SUPERVISED_DEMO_MODE=true` MUST be kept enabled** during public or supervised farmer pilot deployments so that visual pathogen misclassifications cannot trigger automatic chemical prescriptions.

---

## 4. Public Deployment Security & Privacy Verification

- **Admin Authentication & Authorization (`backend/middleware/adminAuth.js`):**
  - Replaced static token and hardcoded fallback with **HMAC-SHA256 signed tokens** (`ADMIN_TOKEN_SECRET`, 24h expiry) and timing-safe credential checks (`ADMIN_USERNAME`, `ADMIN_PASSWORD`). In `NODE_ENV=production`, default `admin123` is rejected (`401`) and login is disabled (`503`) if `ADMIN_PASSWORD` is unset.
  - Protected `GET /api/questions` (farmer contacts), `DELETE /api/questions/:id`, `PATCH /api/questions/:id`, `POST /api/articles`, and `DELETE /api/articles/:id` with `requireAdminAuth`.
  - Removed the client-side `admin123` fallback in [`AdminDashboard.jsx`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/frontend/src/pages/admin/AdminDashboard.jsx) and wired `Authorization: Bearer <token>` in [`ViewQuestions.jsx`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/frontend/src/pages/admin/ViewQuestions.jsx) and [`AuthContext.jsx`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/frontend/src/context/AuthContext.jsx).
  - Verified unauthenticated requests to `/api/questions` and `/api/articles` mutations return **`401 Unauthorized`**, while authenticated admin requests return **`200 OK`**.
- **API Quota & Request Size Protection:** `15MB` Express JSON cap (`10MB` per image), sliding-window rate limiter (`AI_RATE_LIMIT_RPM`, default `30` RPM/IP -> `429`), and server-side-only `GEMINI_API_KEY`.
- **Third-Party Gemini Privacy Notice:** Updated [`SmartScanner.jsx`](file:///c:/Users/Chetankumar/OneDrive/Apps/Mr%20NK/agroguide/frontend/src/pages/SmartScanner.jsx) (EN/KN) to explicitly state that photos are transmitted over HTTPS to the **Google Gemini API (third-party cloud AI processor)** for real-time analysis, AgroGuide does not permanently store images or collect PII, and users should avoid uploading photos of people or personal documents.
- **Git Secret Exclusion:** `.gitignore` excludes all `.env*`, keys, `node_modules/`, `frontend/dist/`, and large image datasets; `0` real keys in Git history.
- **Complete Automated Verification:**
  - `scratch/test_pre_deployment_safety.js`: **16 / 16 PASSED**
  - Existing regression + Phase 9 integration suites: **301 / 301 PASSED** (**317 / 317 total assertions passing**)
  - Production frontend build: `npm --prefix frontend run build` clean (**392 modules**, `4.37s`)
  - **Blocked Check:** Physical mobile hardware camera switching (`getUserMedia` rear/front) over public HTTPS could not be tested on headless desktop hardware.

---

## 5. Exact Instructions: GitHub Upload & Render Single-Service Deployment

> **Note:** Render's free tier supports `100 MB` request bodies and `100s+` request timeouts (compatible with multi-image Gemini calls), though free instances sleep after 15 minutes of inactivity (~30–50s cold start). Verify Render's current free-tier terms in your dashboard before deploying.

### Step 1: Upload to Private GitHub Repository
```bash
# 1. Verify no .env files or secrets are tracked
git status

# 2. Stage and commit
git add .
git status   # Confirm backend/.env and .env are NOT listed!
git commit -m "AgroGuide Phase 10/11 pre-deployment safety release"

# 3. Create a PRIVATE repo at https://github.com/new named 'agroguide-smart-scanner', then push:
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/agroguide-smart-scanner.git
git push -u origin main
```

### Step 2: Deploy on Render (Single Web Service)
1. Log in to [https://render.com](https://render.com) -> **New +** -> **Web Service** -> connect your private `agroguide-smart-scanner` repository.
2. Set:
   - **Runtime:** `Node`
   - **Build Command:**
     ```bash
     npm --prefix backend install && npm --prefix frontend install && npm --prefix frontend run build
     ```
   - **Start Command:**
     ```bash
     node backend/server.js
     ```
   - **Health Check Path:** `/api/health`
3. Add **Environment Variables** under **Environment**:
   - `NODE_ENV` = `production`
   - `GEMINI_API_KEY` = `<your_google_gemini_api_key>`
   - `ALLOWED_ORIGIN` = `https://<your-render-service-name>.onrender.com`
   - `AI_RATE_LIMIT_RPM` = `30`
   - `SUPERVISED_DEMO_MODE` = `true`
   - `ADMIN_USERNAME` = `<your_admin_username>`
   - `ADMIN_PASSWORD` = `<strong_unique_password>`
   - `ADMIN_TOKEN_SECRET` = `<random_64_character_hex_string>`
4. Click **Create Web Service**. Once live, test `https://<your-service>.onrender.com/api/health` and `/scanner` on a mobile phone over HTTPS.
