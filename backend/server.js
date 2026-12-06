const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

// Auto-load .env if available
[path.join(__dirname, '.env'), path.join(__dirname, '..', '.env')].forEach(envPath => {
  if (fs.existsSync(envPath)) {
    try {
      const content = fs.readFileSync(envPath, 'utf8');
      content.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          const idx = trimmed.indexOf('=');
          if (idx !== -1) {
            const key = trimmed.substring(0, idx).trim();
            const val = trimmed.substring(idx + 1).trim().replace(/^["']|["']$/g, '');
            if (val && !val.includes('PASTE_') && !val.includes('your_')) {
              process.env[key] = val;
            }
          }
        }
      });
    } catch (e) {
      // Ignore env parsing error
    }
  }
});

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware with image upload capacity (15MB) & security headers
app.use((req, res, next) => {
  if (typeof res.vary !== 'function') {
    res.vary = () => res;
  }
  if (typeof res.getHeader !== 'function') {
    res.getHeader = () => undefined;
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  if (process.env.NODE_ENV === 'production') {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

// Environment-aware CORS policy
const DEFAULT_ALLOWED_ORIGINS = ['https://agro-by-nk.vercel.app'];
const envAllowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const allowedOrigins = Array.from(new Set([...envAllowedOrigins, ...DEFAULT_ALLOWED_ORIGINS]));

const corsMiddleware = (envAllowedOrigins.length > 0 || process.env.NODE_ENV === 'production')
  ? cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Not allowed by CORS policy'));
      },
      credentials: true
    })
  : cors();

app.use(corsMiddleware);

// Lightweight sliding-window rate limiter for AI endpoints (protects Gemini quota)
const rateBuckets = new Map();
function createRateLimiter(windowMs, maxRequests) {
  return (req, res, next) => {
    const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || 'unknown';
    const now = Date.now();
    const bucket = (rateBuckets.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (bucket.length >= maxRequests) {
      return res.status(429).json({
        success: false,
        errorType: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many AI requests from this client. Please wait a minute and retry.'
      });
    }
    bucket.push(now);
    rateBuckets.set(ip, bucket);
    next();
  };
}
const aiRateLimiter = createRateLimiter(60 * 1000, Number(process.env.AI_RATE_LIMIT_RPM || 30));

app.use(bodyParser.json({ limit: '15mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '15mb' }));

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/crops', require('./routes/crops'));
app.use('/api/pesticides', require('./routes/pesticides'));
app.use('/api/organic', require('./routes/organic'));
app.use('/api/diseases', require('./routes/diseases'));
app.use('/api/weather', require('./routes/weather'));
app.use('/api/articles', require('./routes/articles'));
app.use('/api/farmers', require('./routes/farmers'));
app.use('/api/questions', require('./routes/questions'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/scanner', (req, res, next) => (req.method === 'POST' ? aiRateLimiter(req, res, next) : next()), require('./routes/scanner'));
app.use('/api/assistant', (req, res, next) => (req.method === 'POST' ? aiRateLimiter(req, res, next) : next()), require('./routes/assistant'));

// Health-check & status endpoints for cloud load balancers
app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    uptimeSeconds: Math.round(process.uptime()),
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    system: 'AgroGuide - Smart Pesticide Advisory and Organic Farming Awareness System',
    version: '1.0.0',
    defaultLanguage: 'kn (Kannada)',
    supportedLanguages: ['kn', 'en'],
    project: '3rd Semester Engineering Community Project'
  });
});

// API 404 handler for unmatched /api routes (prevent SPA fallback from intercepting API calls)
app.all(['/api', '/api/*'], (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
});

// Serve frontend production build if available (enables single-port deployment)
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
  // SPA fallback: serve index.html for all non-API routes
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendDistPath, 'index.html'));
  });
}

// Global error handler with status code preservation
app.use((err, req, res, next) => {
  const statusCode = err.status || err.statusCode || 500;
  if (err.type === 'entity.too.large' || statusCode === 413) {
    return res.status(413).json({
      success: false,
      message: 'Image payload is too large. Max allowed size is 15MB. Please use a compressed or smaller image.'
    });
  }
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON request format.'
    });
  }
  console.error('Unhandled Server Error:', err.message);
  res.status(statusCode).json({ success: false, message: err.message || 'Internal Server Error' });
});

// Start listening when executed directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🌾 AgroGuide Backend Server running on port ${PORT}`);
    console.log(`📡 API Status: http://localhost:${PORT}/api/status`);
    console.log(`====================================================`);
  });
}

module.exports = app;

