const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(require('os').tmpdir(), 'agroguide_cdp_' + Date.now());
const chrome = spawn(
  chromePath,
  ['--headless=new', '--remote-debugging-port=9226', '--user-data-dir=' + userDataDir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/crop-diseases'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const targets = await (await fetch('http://127.0.0.1:9226/json')).json();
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
    await new Promise((r) => setTimeout(r, 2000));
    const expr = `(async () => {
      const inputs = Array.from(document.querySelectorAll('input'));
      const searchInput = inputs.find(i => (i.placeholder || '').toLowerCase().includes('search')) || inputs[0];
      if (!searchInput) return { error: 'no search input' };
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      nativeSetter.call(searchInput, 'Septoria');
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => setTimeout(r, 900));
      const afterSearch = document.body.innerText.includes('Septoria');
      nativeSetter.call(searchInput, '');
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise(r => setTimeout(r, 700));

      const selects = Array.from(document.querySelectorAll('select'));
      const typeSel = selects.find(s => Array.from(s.options).some(o => o.value === 'oomycete_disease'));
      let hasOomyceteOption = Boolean(typeSel);
      let filterWorked = false;
      let cardTitles = [];
      if (typeSel) {
        const nativeSelectSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
        nativeSelectSetter.call(typeSel, 'oomycete_disease');
        typeSel.dispatchEvent(new Event('change', { bubbles: true }));
        await new Promise(r => setTimeout(r, 1000));
        cardTitles = Array.from(document.querySelectorAll('h3')).map(h => h.innerText);
        const text = document.body.innerText;
        filterWorked = cardTitles.length > 0 && (text.includes('Phytophthora') || text.includes('Peronospora') || text.includes('Plasmopara') || text.includes('Late Blight') || text.includes('Downy Mildew'));
      }
      return { afterSearch, hasOomyceteOption, filterWorked, cardCount: cardTitles.length, sampleTitle: cardTitles[0] || null };
    })()`;
    const res = await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: expr });
    console.log('UI Search & Filter Check:', JSON.stringify(res.result.value));
    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chrome.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}, 2500);
