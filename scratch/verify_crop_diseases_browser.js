const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER_DIR = path.join(__dirname, 'chrome_crop_disease_test');

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function runBrowserCheck() {
  if (!fs.existsSync(USER_DIR)) fs.mkdirSync(USER_DIR, { recursive: true });
  const chrome = spawn(CHROME, [
    '--headless=new',
    '--remote-debugging-port=9225',
    `--user-data-dir=${USER_DIR}`,
    '--no-first-run',
    'about:blank'
  ], { stdio: 'ignore' });

  let ws;
  try {
    let wsUrl = null;
    for (let i = 0; i < 20; i++) {
      try {
        const list = await (await fetch('http://127.0.0.1:9225/json/list')).json();
        const page = list.find(p => p.type === 'page');
        if (page?.webSocketDebuggerUrl) { wsUrl = page.webSocketDebuggerUrl; break; }
      } catch {}
      await sleep(400);
    }
    if (!wsUrl) throw new Error('Chrome CDP unavailable');

    ws = new WebSocket(wsUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    let id = 1;
    const events = [];
    const pending = new Map();
    ws.onmessage = (ev) => {
      const d = JSON.parse(ev.data);
      if (d.id && pending.has(d.id)) {
        const p = pending.get(d.id);
        pending.delete(d.id);
        if (d.error) p.rej(new Error(d.error.message));
        else p.res(d.result);
      } else if (d.method) events.push(d);
    };
    const send = (method, params = {}) => new Promise((res, rej) => {
      const cid = id++;
      pending.set(cid, { res, rej });
      ws.send(JSON.stringify({ id: cid, method, params }));
    });
    const evalJs = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
      return r.result?.value;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });

    await send('Page.navigate', { url: 'http://localhost:5173/crop-diseases' });
    await sleep(2500);

    const desktopCheck = await evalJs(`(async () => {
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const text = document.body.innerText;
      const selects = Array.from(document.querySelectorAll('select'));
      const cropSelect = selects[1];
      const cropOptionsCount = cropSelect ? cropSelect.options.length - 1 : 0; // minus 'All'

      // Click first 'View Details' / 'ವಿವರ ನೋಡಿ' button
      const expandBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('View Details') || b.textContent.includes('ವಿವರ ನೋಡಿ'));
      if (expandBtn) expandBtn.click();
      await sleep(400);

      const expandedText = document.body.innerText;
      const hasExpandedDetails = expandedText.includes('Differential Identification') || expandedText.includes('ವ್ಯತ್ಯಾಸ ಗುರುತಿಸುವಿಕೆ') || expandedText.includes('Integrated Pest Management') || expandedText.includes('ಸಮಗ್ರ ನಿರ್ವಹಣೆ');
      const hasPesticideLink = Boolean(Array.from(document.querySelectorAll('a')).find(a => a.getAttribute('href')?.includes('/pesticide-advisory')));

      // Toggle language to English if Kannada, or Kannada if English
      const langBtn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('English') || b.textContent.includes('ಕನ್ನಡ'));
      if (langBtn) langBtn.click();
      await sleep(500);
      const toggledText = document.body.innerText;

      return {
        hasCounters75: text.includes('75'),
        cropOptionsCount,
        hasExpandedDetails,
        hasPesticideLink,
        desktopOverflow: document.documentElement.scrollWidth > window.innerWidth,
        languageToggledCleanly: toggledText !== text
      };
    })()`);

    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await sleep(1000);
    const mobileCheck = await evalJs(`({
      mobileOverflow: document.documentElement.scrollWidth > 394,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth
    })`);

    const consoleErrors = events.filter(e => e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error').length;
    const httpErrors = events.filter(e => e.method === 'Network.responseReceived' && e.params.response.status >= 400).length;

    const summary = { desktopCheck, mobileCheck, consoleErrors, httpErrors };
    console.log('[Browser /crop-diseases Check]:', JSON.stringify(summary, null, 2));
    fs.writeFileSync(path.join(__dirname, 'crop_disease_browser_check.json'), JSON.stringify(summary, null, 2));

    if (!desktopCheck.hasCounters75 || desktopCheck.cropOptionsCount !== 75 || !desktopCheck.hasExpandedDetails || !desktopCheck.hasPesticideLink || consoleErrors > 0 || httpErrors > 0 || mobileCheck.mobileOverflow) {
      process.exit(1);
    }
  } finally {
    if (ws) ws.close();
    chrome.kill();
    try { fs.rmSync(USER_DIR, { recursive: true, force: true }); } catch {}
  }
}

runBrowserCheck().catch(err => {
  console.error('Browser check failed:', err);
  process.exit(1);
});
