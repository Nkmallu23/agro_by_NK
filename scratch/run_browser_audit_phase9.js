const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER_DATA_DIR = path.join(__dirname, 'chrome_temp_profile');
const BASE_URL = 'http://localhost:5173';
const CDP_PORT = 9223;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.idCounter = 1;
    this.pending = new Map();
    this.events = [];
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);
        if (data.id && this.pending.has(data.id)) {
          const { resolve: res, reject: rej } = this.pending.get(data.id);
          this.pending.delete(data.id);
          if (data.error) rej(new Error(data.error.message));
          else res(data.result);
        } else if (data.method) {
          this.events.push(data);
        }
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.idCounter++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || 'JS Evaluation Error');
    }
    return res.result?.value;
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function runBrowserAudit() {
  if (!fs.existsSync(USER_DATA_DIR)) fs.mkdirSync(USER_DATA_DIR, { recursive: true });

  console.log('[Browser Audit] Launching headless Google Chrome...');
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${USER_DATA_DIR}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    'about:blank'
  ], { stdio: 'ignore' });

  let client = null;
  try {
    // Wait for CDP endpoint
    let wsUrl = null;
    for (let i = 0; i < 20; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
        const pages = await res.json();
        const page = pages.find(p => p.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          wsUrl = page.webSocketDebuggerUrl;
          break;
        }
      } catch (_) {}
      await sleep(500);
    }
    if (!wsUrl) throw new Error('Could not connect to Chrome CDP endpoint');

    client = new CDPClient(wsUrl);
    await client.connect();
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    await client.send('Network.enable');

    // Set Desktop viewport 1280x800
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false
    });

    const routes = [
      '/',
      '/crops',
      '/crops/rice',
      '/pesticide-advisory',
      '/scanner',
      '/assistant',
      '/organic-farming',
      '/crop-diseases',
      '/weather',
      '/learning',
      '/expert-contact',
      '/profile',
      '/admin'
    ];

    const routeResults = [];
    for (const route of routes) {
      const eventStartIdx = client.events.length;
      await client.send('Page.navigate', { url: `${BASE_URL}${route}` });
      await sleep(1800);

      const pageCheck = await client.eval(`(() => {
        const text = document.body ? document.body.innerText.trim() : '';
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        return {
          title: document.title,
          textLength: text.length,
          hasContent: text.length > 50,
          horizontalOverflow: overflow,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth
        };
      })()`);

      const newEvents = client.events.slice(eventStartIdx);
      const consoleErrors = newEvents
        .filter(e => e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error')
        .map(e => e.params.args?.map(a => a.value || a.description).join(' '));
      const exceptions = newEvents
        .filter(e => e.method === 'Runtime.exceptionThrown')
        .map(e => e.params.exceptionDetails?.text || 'Exception');
      const httpErrors = newEvents
        .filter(e => e.method === 'Network.responseReceived' && e.params.response.status >= 400)
        .map(e => ({ url: e.params.response.url, status: e.params.response.status }));

      const status = pageCheck.hasContent && exceptions.length === 0 ? 'PASS' : 'FAIL';
      console.log(`  [${status}] ${route} -> Text: ${pageCheck.textLength} chars | ConsoleErrs: ${consoleErrors.length} | HTTPErrs: ${httpErrors.length} | Overflow: ${pageCheck.horizontalOverflow}`);

      routeResults.push({
        route,
        status,
        ...pageCheck,
        consoleErrors,
        exceptions,
        httpErrors
      });
    }

    // Deep interactive test on /scanner
    console.log('\n[Browser Audit] Running deep interactive tests on /scanner...');
    await client.send('Page.navigate', { url: `${BASE_URL}/scanner` });
    await sleep(2000);

    const scannerAudit = await client.eval(`(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const results = {};

      // Ensure English is selected first if currently in Kannada
      const isCurrentlyKn = /[\u0C80-\u0CFF]/.test(document.body.innerText);
      results.initialLanguage = isCurrentlyKn ? 'kn' : 'en';
      if (isCurrentlyKn) {
        const langBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('English') || b.textContent.includes('EN') || b.textContent.includes('ಕನ್ನಡ'));
        if (langBtn) {
          langBtn.click();
          await sleep(500);
        }
      }

      // 1. Check 4 Category Cards
      const bodyText = document.body.innerText;
      results.hasAll4Categories = ['Scan Plant', 'Scan Soil', 'Scan Fertilizer', 'Scan Seeds'].every(c => bodyText.includes(c));

      // 2. Check 4-Angle Multi-Perspective Tray
      results.has4PerspectiveSlots = ['Leaf Close-Up', 'Leaf Underside', 'Whole Plant Canopy', 'Stem / Fruit / Crown'].every(s => bodyText.includes(s));

      // 3. Check 75 Crops dropdown
      const dropdownTrigger = Array.from(document.querySelectorAll('div, span')).find(el => el.textContent.includes('Search all 75 crops'));
      results.hasCropSearchDropdown = Boolean(dropdownTrigger);

      // 4. Test Upload Tab file input BEFORE selecting sample (since upload dropzone hides when preview active)
      const fileInputInitial = document.querySelector('input[type="file"]');
      results.hasFileUploadInput = Boolean(fileInputInitial);

      // 5. Test Sample Tab & 4-Angle Multi-Image Selection
      const sampleBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Sample Images') || b.textContent.includes('Sample'));
      if (sampleBtn) sampleBtn.click();
      await sleep(500);

      // Select Rice Blast in Slot 1
      const riceBlastBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Rice Blast Lesions'));
      if (riceBlastBtn) riceBlastBtn.click();
      await sleep(400);

      // Switch to Slot 2 (Leaf Underside) and select Tomato Early Blight
      const slot2Card = Array.from(document.querySelectorAll('h4')).find(h => h.textContent.includes('Leaf Underside'));
      if (slot2Card) slot2Card.closest('div[class*="cursor-pointer"]').click();
      await sleep(400);

      const tomatoBlightBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Tomato Early Blight'));
      if (tomatoBlightBtn) tomatoBlightBtn.click();
      await sleep(500);

      results.multiPerspectiveCapturedText = document.body.innerText.includes('2 / 4 Captured') || document.body.innerText.includes('2 / 4');

      // 6. Click Analyze & Verify Live Multi-Image Synthesis Result Renders
      const analyzeBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Confirm') || b.textContent.includes('Analyze'));
      results.hasAnalyzeButton = Boolean(analyzeBtn);
      if (analyzeBtn) {
        analyzeBtn.click();
        for (let w = 0; w < 25; w++) {
          await sleep(1000);
          if (document.body.innerText.includes('Multi-Perspective Synthesis Findings') || document.body.innerText.includes('Diagnostic Report')) {
            break;
          }
        }
        results.liveMultiImageResultRendered = document.body.innerText.includes('Diagnostic Report') || document.body.innerText.includes('Multi-Perspective Synthesis Findings');
        results.multiPerspectiveSynthesisCardVisible = document.body.innerText.includes('Multi-Perspective Synthesis Findings');
      }

      // 7. Reset and Test Camera Tab graceful handling
      const resetBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Scan Again') || b.textContent.includes('Remove'));
      if (resetBtn) resetBtn.click();
      await sleep(300);
      const camBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Camera'));
      if (camBtn) camBtn.click();
      await sleep(700);
      results.cameraTabTested = true;

      // 8. Test Language Switch EN -> KN
      const langToggle = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('ಕನ್ನಡ') || b.textContent.includes('EN'));
      results.hasLanguageToggle = Boolean(langToggle);
      if (langToggle) {
        langToggle.click();
        await sleep(500);
        results.kannadaRendered = /[\u0C80-\u0CFF]/.test(document.body.innerText);
      }

      return results;
    })()`);

    console.log('  Scanner Interactive Audit:', JSON.stringify(scannerAudit, null, 2));

    // Mobile Responsiveness Test (390x844)
    console.log('\n[Browser Audit] Testing Mobile Viewport (390x844)...');
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true
    });

    const mobileRoutes = ['/', '/crops', '/pesticide-advisory', '/scanner'];
    const mobileResults = [];
    for (const r of mobileRoutes) {
      await client.send('Page.navigate', { url: `${BASE_URL}${r}` });
      await sleep(1400);
      const mobCheck = await client.eval(`(() => {
        const overflowEls = Array.from(document.querySelectorAll('*'))
          .filter(el => el.getBoundingClientRect().right > 394)
          .slice(0, 5)
          .map(el => ({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), right: Math.round(el.getBoundingClientRect().right) }));
        return {
          horizontalOverflow: document.documentElement.scrollWidth > 394,
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflowEls
        };
      })()`);
      console.log(`  [Mobile ${r}] Overflow: ${mobCheck.horizontalOverflow} (scrollWidth=${mobCheck.scrollWidth}, innerWidth=${mobCheck.innerWidth})`, mobCheck.overflowEls.length ? JSON.stringify(mobCheck.overflowEls) : '');
      mobileResults.push({ route: r, ...mobCheck });
    }

    const report = {
      auditTitle: 'AgroGuide Phase 9 Real Browser Automation Report',
      timestamp: new Date().toISOString(),
      browserEngine: 'Google Chrome Headless via CDP',
      desktopViewport: '1280x800',
      mobileViewport: '390x844',
      summary: {
        totalRoutesTested: routeResults.length,
        routesPassed: routeResults.filter(r => r.status === 'PASS').length,
        routesFailed: routeResults.filter(r => r.status === 'FAIL').length,
        totalConsoleErrors: routeResults.reduce((s, r) => s + r.consoleErrors.length, 0),
        totalExceptions: routeResults.reduce((s, r) => s + r.exceptions.length, 0),
        totalHttpErrors: routeResults.reduce((s, r) => s + r.httpErrors.length, 0),
        mobileOverflowCount: mobileResults.filter(m => m.horizontalOverflow).length
      },
      routeResults,
      scannerInteractiveAudit: scannerAudit,
      mobileResponsiveness: mobileResults
    };

    const outPath = path.join(__dirname, 'browser_test_report_phase9.json');
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
    console.log(`\n[Browser Audit] Report saved to: ${outPath}`);
  } finally {
    if (client) client.close();
    chrome.kill();
    try { fs.rmSync(USER_DATA_DIR, { recursive: true, force: true }); } catch (_) {}
  }
}

runBrowserAudit().catch(err => {
  console.error('[Browser Audit Error]:', err);
  process.exit(1);
});
