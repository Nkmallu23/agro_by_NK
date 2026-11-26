const fs = require('fs');
const path = require('path');
const http = require('http');

const ROOT_DIR = path.join(__dirname, '..');

function scanForSecrets(dir, extensions = ['.js', '.jsx', '.json', '.md', '.html']) {
  const findings = [];
  const ignoreDirs = ['node_modules', '.git', 'chrome_temp_profile', 'phase9_unseen_images', 'real_images'];

  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (ignoreDirs.includes(entry.name)) continue;
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (extensions.includes(path.extname(entry.name))) {
        if (entry.name === '.env') continue;
        const content = fs.readFileSync(fullPath, 'utf8');
        // Check for hardcoded Google API keys (AIza...)
        const matches = content.match(/AIza[0-9A-Za-z\-_]{35}/g);
        if (matches) {
          findings.push({ file: path.relative(ROOT_DIR, fullPath), count: matches.length });
        }
      }
    }
  }
  walk(dir);
  return findings;
}

function measureEndpoint(urlPath) {
  return new Promise((resolve) => {
    const start = Date.now();
    http.get(`http://127.0.0.1:5000${urlPath}`, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        resolve({
          endpoint: urlPath,
          status: res.statusCode,
          latencyMs: Date.now() - start,
          headers: {
            xContentTypeOptions: res.headers['x-content-type-options'] || null,
            xFrameOptions: res.headers['x-frame-options'] || null,
            accessControlAllowOrigin: res.headers['access-control-allow-origin'] || null
          },
          bodySizeBytes: Buffer.byteLength(body)
        });
      });
    }).on('error', (err) => {
      resolve({ endpoint: urlPath, status: 0, error: err.message, latencyMs: Date.now() - start });
    });
  });
}

async function runSecurityAndPerfAudit() {
  console.log('[Security & Performance Audit] Running Phase 9 audit...');

  // 1. Secret Exposure Scan (Source + Built Frontend Dist)
  const sourceSecrets = scanForSecrets(path.join(ROOT_DIR, 'backend'));
  const frontendSrcSecrets = scanForSecrets(path.join(ROOT_DIR, 'frontend', 'src'));
  const distPath = path.join(ROOT_DIR, 'frontend', 'dist');
  const distSecrets = fs.existsSync(distPath) ? scanForSecrets(distPath) : [];

  // 2. Inspect backend/server.js middleware posture
  const serverCode = fs.readFileSync(path.join(ROOT_DIR, 'backend', 'server.js'), 'utf8');
  const securityControls = {
    usesHelmet: serverCode.includes('helmet'),
    usesCors: serverCode.includes('cors'),
    usesRateLimiter: serverCode.includes('rateLimit') || serverCode.includes('express-rate-limit'),
    hasJsonBodyLimit: serverCode.includes('limit:'),
    masksSecretsInLogs: fs.readFileSync(path.join(ROOT_DIR, 'backend', 'routes', 'scanner.js'), 'utf8').includes('maskSecret')
  };

  // 3. Probe Live API Security Headers & Latency
  const endpoints = ['/api/status', '/api/crops', '/api/pesticides/crops', '/api/scanner/config', '/api/scanner/multi-image-slots'];
  const apiMetrics = [];
  for (const ep of endpoints) {
    apiMetrics.push(await measureEndpoint(ep));
  }

  // 4. Inspect /api/scanner/config for accidental key exposure
  const configRes = await new Promise((resolve) => {
    http.get('http://127.0.0.1:5000/api/scanner/config', (res) => {
      let b = '';
      res.on('data', c => b += c);
      res.on('end', () => resolve(b));
    }).on('error', () => resolve(''));
  });
  const configLeaksKey = /AIza[0-9A-Za-z\-_]{35}/.test(configRes);

  // 5. Inspect Frontend Bundle Size Performance
  const assetsDir = path.join(ROOT_DIR, 'frontend', 'dist', 'assets');
  let bundleAssets = [];
  let totalBundleBytes = 0;
  if (fs.existsSync(assetsDir)) {
    bundleAssets = fs.readdirSync(assetsDir).map(f => {
      const sz = fs.statSync(path.join(assetsDir, f)).size;
      totalBundleBytes += sz;
      return { file: f, sizeKB: Number((sz / 1024).toFixed(2)) };
    }).sort((a, b) => b.sizeKB - a.sizeKB);
  }

  const recommendations = [];
  if (!securityControls.usesHelmet) recommendations.push('Add helmet middleware to backend/server.js for strict HTTP security headers (CSP, X-Frame-Options, HSTS).');
  if (!securityControls.usesRateLimiter) recommendations.push('Add express-rate-limit to /api/scanner/analyze to protect Gemini API quota from abuse in public production.');

  const report = {
    auditTitle: 'AgroGuide Phase 9 Security & Performance Audit',
    timestamp: new Date().toISOString(),
    secretExposureCheck: {
      backendLeaks: sourceSecrets.length,
      frontendSrcLeaks: frontendSrcSecrets.length,
      frontendDistBundleLeaks: distSecrets.length,
      apiConfigEndpointLeaksKey: configLeaksKey,
      status: (sourceSecrets.length + frontendSrcSecrets.length + distSecrets.length === 0 && !configLeaksKey) ? 'PASS_ZERO_EXPOSURES' : 'FAIL_EXPOSURE_DETECTED'
    },
    backendSecurityControls: securityControls,
    apiLatencyAndHeaders: apiMetrics,
    frontendPerformance: {
      totalAssetsCount: bundleAssets.length,
      totalBundleSizeKB: Number((totalBundleBytes / 1024).toFixed(2)),
      codeSplittingEnabled: bundleAssets.length > 10,
      largestChunks: bundleAssets.slice(0, 5)
    },
    hardeningRecommendations: recommendations
  };

  const outPath = path.join(__dirname, 'security_audit_phase9.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`[Security Audit] Saved report to: ${outPath}`);
  console.log(`  Secret Exposure Status: ${report.secretExposureCheck.status}`);
  console.log(`  Security Controls:`, securityControls);
  console.log(`  Frontend Total Bundle: ${report.frontendPerformance.totalBundleSizeKB} KB across ${report.frontendPerformance.totalAssetsCount} code-split chunks`);
}

runSecurityAndPerfAudit().catch(console.error);
