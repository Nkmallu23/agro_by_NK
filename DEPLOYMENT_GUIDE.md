# AgroGuide Cloud Deployment & GitHub Upload Guide

This guide provides **beginner-friendly instructions** for safely uploading AgroGuide to a **private GitHub repository** and deploying it on compatible free/affordable cloud hosting.

---

## 1. Cloud Hosting Comparison (Stack Compatibility)

AgroGuide uses **React/Vite** + **Node.js/Express** + **Google Gemini Vision** (up to `15MB` JSON image payloads, `5–15s` AI inference latency).

| Hosting Option | Frontend | Backend | Request Timeout | Upload Limit | Cold Start | Cost | Fit for AgroGuide |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **Render (Single Web Service)** | `frontend/dist` | Express API | **100s+** | **100 MB** | ~30–50s (Free tier) | **\$0/mo** (Free) | **Recommended (Simplest):** Zero CORS friction, handles 15MB base64 & 12s Gemini calls cleanly. |
| **Vercel (Frontend) + Render (Backend)** | Vercel Edge | Render Web Service | Vercel: 10s (Hobby)<br>Render: 100s+ | Vercel: 4.5MB<br>Render: 100MB | Render: ~30–50s | **\$0/mo** (Free) | **Recommended (Split):** Fast global CDN for React UI + high-timeout Render backend for Gemini. |
| **Vercel Serverless (Full Stack)** | Vercel Edge | Serverless Fn | **10s (Hobby)** | **4.5 MB** | <1s | \$0/mo | **NOT Compatible** for multi-image Gemini scans (10s timeout & 4.5MB body cap). |
| **Cloudflare Pages + Koyeb/Railway** | CF Pages | Node container | 60s+ | 50 MB+ | Low | \$0–\$5/mo | Good alternative if Render free tier sleeps too often during field trials. |

**Selected Architecture:** **Render Single Web Service** (or **Vercel Frontend + Render Backend**) because Node.js Express handles `15MB` multi-image payloads and `5–15s` Gemini multimodal calls without hitting Vercel's 4.5MB/10s Hobby limits.

---

## 2. Step-by-Step: Upload to Private GitHub Repository

1. **Verify `.gitignore` excludes secrets and large datasets:**
   - Ensure `backend/.env`, `node_modules/`, `frontend/dist/`, and `scratch/phase9_unseen_images/` are listed in `.gitignore`.
   - Confirm no API keys are staged:
     ```bash
     git status
     ```
2. **Create a private repository on GitHub:**
   - Go to [https://github.com/new](https://github.com/new)
   - Name it `agroguide-smart-scanner`, select **Private**, and click **Create repository** (do not initialize with README).
3. **Commit and push from your terminal:**
   ```bash
   git add .
   git status   # Double-check NO .env files appear!
   git commit -m "AgroGuide Phase 10 production-ready release"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/agroguide-smart-scanner.git
   git push -u origin main
   ```

---

## 3. Step-by-Step: Deploy on Render (Free Tier, Single Service)

Because `backend/server.js` automatically serves `frontend/dist/` when present, you can deploy **both frontend and backend in one service**:

1. Sign in to [https://render.com](https://render.com) with GitHub and click **New + -> Web Service**.
2. Connect your private `agroguide-smart-scanner` repository.
3. Configure the service settings:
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
4. Add **Environment Variables** in Render Dashboard -> **Environment**:
   - `NODE_ENV` = `production`
   - `GEMINI_API_KEY` = `<your_real_gemini_api_key>`
   - `ALLOWED_ORIGIN` = `https://<your-render-app>.onrender.com`
   - `AI_RATE_LIMIT_RPM` = `30`
5. Click **Create Web Service**. Render provides **automatic HTTPS**, which is **required** for mobile phone camera access (`getUserMedia`).

---

## 4. Optional Split Deployment (Vercel Frontend + Render Backend)

If you prefer hosting the frontend on **Vercel** (`frontend/` root directory):
1. Deploy the backend on Render as above (without building `frontend` if desired, or keeping it as fallback).
2. In Vercel, import the repo, set **Root Directory** to `frontend`, **Build Command** to `npm run build`, **Output Directory** to `dist`.
3. Set Vercel Environment Variable:
   - `VITE_API_BASE_URL` = `https://<your-render-backend>.onrender.com`
4. Set `ALLOWED_ORIGIN` on Render to `https://<your-vercel-app>.vercel.app`.

---

## 5. Post-Deployment Smoke Test

Once live, verify:
1. `GET https://<your-domain>/api/health` returns `{"ok": true, "environment": "production"}`.
2. `GET https://<your-domain>/api/scanner/config` returns `"hasApiKey": true` and **no** raw key.
3. Open `https://<your-domain>/scanner` on an Android/iOS mobile phone over HTTPS and verify Rear/Front camera switching, 4-perspective capture, and English/Kannada toggle.
