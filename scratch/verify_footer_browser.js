const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const dir = path.join(require('os').tmpdir(), 'agroguide_footer_' + Date.now());
const c = spawn(
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ['--headless=new', '--remote-debugging-port=9230', '--user-data-dir=' + dir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const t = (await (await fetch('http://127.0.0.1:9230/json')).json()).find((x) => x.type === 'page');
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
    await new Promise((r) => setTimeout(r, 1500));
    const res = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        const f1 = document.querySelector('footer')?.innerText || '';
        const langBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('English') || b.innerText.includes('ಕನ್ನಡ'));
        if (langBtn) langBtn.click();
        await new Promise(r => setTimeout(r, 400));
        const f2 = document.querySelector('footer')?.innerText || '';
        const combined = f1 + '\\n' + f2;
        return {
          hasFooter: f1.length > 0 && f2.length > 0,
          hasBrand: combined.includes('AgroGuide'),
          noEnglishBadge: !combined.includes('3rd Semester Engineering Community Project'),
          noKannadaBadge: !combined.includes('3ನೇ ಸೆಮಿಸ್ಟರ್ ಎಂಜಿನಿಯರಿಂಗ್ ಸಮುದಾಯ ಯೋಜನೆ'),
          noBookIconInFooter: !combined.includes('📚')
        };
      })()`
    });
    console.log('Footer Chrome Check:', JSON.stringify(res.result.value));
    ws.close();
  } finally {
    c.kill();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch {}
  }
}, 2000);
