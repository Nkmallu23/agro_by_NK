const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const dir = path.join(require('os').tmpdir(), 'agroguide_logo_' + Date.now());
const c = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ['--headless=new', '--remote-debugging-port=9232', '--user-data-dir=' + dir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const t = (await (await fetch('http://127.0.0.1:9232/json')).json()).find((x) => x.type === 'page');
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    let id = 1;
    const send = (m, p = {}) =>
      new Promise((res, rej) => {
        const cur = id++;
        const h = (e) => {
          const d = JSON.parse(e.data);
          if (d.id === cur) {
            ws.removeEventListener('message', h);
            d.error ? rej(d.error) : res(d.result);
          }
        };
        ws.addEventListener('message', h);
        ws.send(JSON.stringify({ id: cur, method: m, params: p }));
      });
    await new Promise((r) => ws.addEventListener('open', r));
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await new Promise((r) => setTimeout(r, 1500));

    const desktop = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const imgs = Array.from(document.querySelectorAll('img[src*="agroguide"]'));
        const allLoaded = imgs.length >= 4 && imgs.every(i => i.complete && i.naturalWidth > 0);
        const fav = document.querySelector('link[rel="icon"]')?.getAttribute('href');
        const text = document.body.innerText;
        const noOldAiPrefix = !text.includes('AI Farmer Assistant') && !text.includes('AI Smart Scanner') && !text.includes('AI ಕೃಷಿ ಮಿತ್ರ') && !text.includes('AI ಸ್ಮಾರ್ಟ್ ಸ್ಕ್ಯಾನರ್');
        const desktopOverflow = document.documentElement.scrollWidth > window.innerWidth;
        return { logoImgsCount: imgs.length, allLoaded, fav, noOldAiPrefix, desktopOverflow };
      })()`
    });

    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await new Promise((r) => setTimeout(r, 400));
    const mobile = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `({ mobileOverflow: document.documentElement.scrollWidth > window.innerWidth })`
    });

    const favStatus = (await fetch('http://localhost:5173/favicon.png')).status;
    const fullLogoStatus = (await fetch('http://localhost:5173/images/agroguide-logo.png')).status;
    console.log('Logo Chrome Check:', JSON.stringify({ ...desktop.result.value, ...mobile.result.value, favStatus, fullLogoStatus }));
    ws.close();
  } finally {
    c.kill();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  }
}, 2000);
