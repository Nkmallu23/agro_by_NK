const crypto = require('crypto');

// Generate an unpredictable runtime secret if ADMIN_TOKEN_SECRET is not set
const RUNTIME_SECRET = process.env.ADMIN_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyAdminCredentials(username, password) {
  const isProd = process.env.NODE_ENV === 'production';
  const expectedUser = (process.env.ADMIN_USERNAME || 'admin').trim();
  const expectedPass = (process.env.ADMIN_PASSWORD || (isProd ? '' : 'admin123')).trim();

  if (!expectedPass) {
    return { ok: false, configured: false, reason: 'Admin credentials are not configured for production.' };
  }

  const valid = safeEqual(username, expectedUser) && safeEqual(password, expectedPass);
  return { ok: valid, configured: true };
}

function issueAdminToken(username) {
  const payload = {
    sub: username,
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + TOKEN_TTL_MS
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', RUNTIME_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto.createHmac('sha256', RUNTIME_SECRET).update(encoded).digest('base64url');
  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function requireAdminAuth(req, res, next) {
  const authHeader = req.headers?.authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const token = match ? match[1].trim() : null;
  const decoded = verifyAdminToken(token);

  if (!decoded) {
    return res.status(401).json({
      success: false,
      errorType: 'UNAUTHORIZED',
      message: 'Valid administrator authorization token is required.'
    });
  }

  req.adminUser = decoded;
  next();
}

module.exports = {
  verifyAdminCredentials,
  issueAdminToken,
  verifyAdminToken,
  requireAdminAuth
};
