const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(require('os').tmpdir(), 'agroguide_seed_cdp_' + Date.now());
const chrome = spawn(
  chromePath,
  ['--headless=new', '--remote-debugging-port=9227', '--user-data-dir=' + userDataDir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/scanner/seed'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const targets = await (await fetch('http://127.0.0.1:9227/json')).json();
    const pageTarget = targets.find((t) => t.type === 'page');
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    let id = 1;
    const send = (method, params = {}) =>
      new Promise((res, rej) => {
        const cur = id++;
        const h = (ev) => {
          const d = JSON.parse(ev.data);
          if (d.id === cur) {
            ws.removeEventListener('message', h);
            d.error ? rej(d.error) : res(d.result);
          }
        };
        ws.addEventListener('message', h);
        ws.send(JSON.stringify({ id: cur, method, params }));
      });
    await new Promise((r) => ws.addEventListener('open', r));
    await send('Runtime.enable');
    await new Promise((r) => setTimeout(r, 2200));

    const res = await send('Runtime.evaluate', {
      returnByValue: true,
      expression: `(() => {
        const text = document.body.innerText;
        const hasSeedSlots = (text.includes('Entire Seed Sample') || text.includes('ಸಂಪೂರ್ಣ ಬೀಜದ ಮಾದರಿ'))
          && (text.includes('Individual Seed Close-Up') || text.includes('ಪ್ರತ್ಯೇಕ ಬೀಜದ ಹತ್ತಿರದ ನೋಟ'))
          && (text.includes('Seed Packet / Label') || text.includes('ಬೀಜದ ಪ್ಯಾಕೆಟ್ / ಟ್ಯಾಗ್'));
        const hasTips = (text.includes('Clean plain background') || text.includes('ಶುದ್ಧ ಸರಳ ಹಿನ್ನೆಲೆ'))
          && (text.includes('Single layer') || text.includes('ಒಂದೇ ಪದರ'));
        const noLeafUnderside = !text.includes('Leaf Underside') && !text.includes('ಎಲೆಯ ಹಿಂಭಾಗ');
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        return { hasSeedSlots, hasTips, noLeafUnderside, overflow };
      })()`
    });
    console.log('Chrome /scanner/seed Check:', JSON.stringify(res.result.value));
    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chrome.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}, 2500);
