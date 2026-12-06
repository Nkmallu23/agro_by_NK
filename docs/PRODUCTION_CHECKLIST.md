# AgroGuide Production & Farmer Pilot Readiness Checklist

Use this checklist before starting **supervised farmer pilot trials**.

---

## 1. Security & Secrets
- [x] `backend/.env` and `.env` excluded in `.gitignore`
- [x] `0` hardcoded `AIza...` keys in Git history, `backend/`, `frontend/src/`, or `frontend/dist/`
- [x] `/api/scanner/config` returns boolean `hasApiKey` only (never raw key)
- [x] `maskSecret()` redacts keys in all server error logs
- [x] `ALLOWED_ORIGIN` CORS restriction configured for production
- [x] HTTP security headers enabled (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `X-XSS-Protection`, `Strict-Transport-Security` in `production`)
- [x] Sliding-window rate limiter (`AI_RATE_LIMIT_RPM`, default 30 RPM/IP) active on `POST /api/scanner/*` and `POST /api/assistant/*`

## 2. Production Configuration
- [x] Zero hardcoded `localhost:5000` or `127.0.0.1:5000` in production frontend bundle (`frontend/src/config/api.js`)
- [x] Dynamic `process.env.PORT` support in `backend/server.js`
- [x] Health-check endpoint `GET /api/health` and `GET /api/status`
- [x] `15MB` JSON body limit & `10MB` per-image cap with clean HTTP `413`/`400` JSON errors
- [x] SPA fallback serves `frontend/dist/index.html` cleanly without intercepting `/api/*`

## 3. Mobile Camera & Low-Bandwidth Readiness
- [ ] Hosted over **HTTPS** (required by iOS Safari & Android Chrome for `navigator.mediaDevices.getUserMedia`)
- [x] Front/Rear camera switch button (`facingMode: 'environment' | 'user'`) verified in `SmartScanner.jsx`
- [x] Gallery upload (`JPG`, `PNG`, `WEBP`) + client-side `optimizeImage()` compression (1280px, JPEG 0.85)
- [x] 4-perspective capture tray (`leaf_close_up`, `leaf_underside`, `entire_plant`, `stem_or_fruit`)
- [x] English & Kannada (`EN / ಕನ್ನಡ`) toggle verified across UI and AI responses
- [x] Graceful offline / quota `503 INFRASTRUCTURE_FAILURE` message (never fabricates diagnoses)

## 4. Farmer Safety & Privacy
- [x] Explicit AI Advisory Disclaimer displayed in `SmartScanner.jsx` (decision-support only, not confirmed diagnosis)
- [x] KVK / agricultural extension officer confirmation advised before chemical treatment
- [x] `0` chemical pesticide recommendations on healthy foliage, uncertain/blurry images, non-agricultural objects, and AI observational findings
- [x] Transient image processing notice displayed (farmer photos are not permanently stored or tied to PII)
