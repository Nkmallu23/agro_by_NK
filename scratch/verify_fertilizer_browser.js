const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(require('os').tmpdir(), 'agroguide_fert_cdp_' + Date.now());
const chrome = spawn(
  chromePath,
  ['--headless=new', '--remote-debugging-port=9229', '--user-data-dir=' + userDataDir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/scanner/fertilizer'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const targets = await (await fetch('http://127.0.0.1:9229/json')).json();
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
      const initText = document.body.innerText;
      const hasFertSlots = (initText.includes('Front Packaging') || initText.includes('ಮುಂಭಾಗದ ಪ್ಯಾಕೇಜಿಂಗ್'))
        && (initText.includes('Nutrient Composition') || initText.includes('ಪೋಷಕಾಂಶ ವಿವರ'));
      const noLeafUnderside = !initText.includes('Leaf Underside') && !initText.includes('ಎಲೆಯ ಹಿಂಭಾಗ');

      const origFetch = window.fetch;
      window.fetch = async (url, opts) => {
        if (String(url).includes('/api/scanner/analyze')) {
          return new Response(JSON.stringify({
            success: true,
            isLiveAI: true,
            provider: 'Google Gemini Multimodal Vision (Browser Check)',
            category: 'FERTILIZER_PRODUCT',
            identifiedName: { en: 'DAP (Di-Ammonium Phosphate 18-46-0)', kn: 'ಡಿಎಪಿ (DAP 18-46-0)' },
            confidence: 0.93,
            validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'FERTILIZER_PRODUCT', confidence: 0.93 },
            fertilizerAnalysis: {
              identifiedName: { en: 'DAP (Di-Ammonium Phosphate 18-46-0)', kn: 'ಡಿಎಪಿ (DAP 18-46-0)' },
              productIdentification: {
                fertilizerId: 'dap_18_46_0',
                databaseMatched: true,
                productName: 'IFFCO DAP 18-46-0',
                brand: 'IFFCO',
                fertilizerCategory: { en: 'Phosphorus Fertilizers', kn: 'ರಂಜಕಯುಕ್ತ ಗೊಬ್ಬರಗಳು' },
                chemicalName: 'Diammonium Hydrogen Phosphate',
                grade: '18-46-0',
                modelConfidence: 0.93,
                authenticityDisclaimer: { en: 'Label OCR does not verify authenticity.', kn: 'ಅಸಲಿತನವನ್ನು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ.' }
              },
              nutrientComposition: [
                { symbol: 'N', name: { en: 'Nitrogen (N)', kn: 'ಸಾರಜನಕ (N)' }, value: 18, unit: '% w/w', role: { en: 'Vegetative growth.', kn: 'ಬೆಳವಣಿಗೆ.' } },
                { symbol: 'P2O5', name: { en: 'Phosphate (as P2O5)', kn: 'ರಂಜಕ (P2O5)' }, value: 46, unit: '% w/w', elementalNote: '~20.1% elemental P', role: { en: 'Root establishment.', kn: 'ಬೇರು ಬೆಳವಣಿಗೆ.' } }
              ],
              whatIsItUsedFor: {
                heading: { en: 'What is this fertilizer used for?', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವುದಕ್ಕಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ?' },
                summary: { en: 'Basal phosphorus and starter nitrogen for root establishment.', kn: 'ಬೇರಿನ ಬೆಳವಣಿಗೆಗೆ ರಂಜಕ ಮತ್ತು ಸಾರಜನಕ ನೀಡುತ್ತದೆ.' },
                diseaseDisclaimer: { en: 'Does NOT cure infectious plant diseases.', kn: 'ರೋಗಗಳನ್ನು ಗುಣಪಡಿಸುವುದಿಲ್ಲ.' }
              },
              suitableCropsAndPlants: {
                heading: { en: 'Suitable Crops and Plants', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವ ಬೆಳೆಗಳಿಗೆ ಬಳಸಬಹುದು?' },
                counts: { supported: 75, conditional: 0, restricted: 0, insufficient: 0 },
                supported: [
                  {
                    cropId: 'rice',
                    cropName: { en: 'Rice (Paddy)', kn: 'ಭತ್ತ' },
                    scientificName: 'Oryza sativa',
                    emoji: '🌾',
                    category: 'cereals',
                    categoryName: { en: 'Cereals', kn: 'ಧಾನ್ಯಗಳು' },
                    whyUseful: { en: 'Supports early root establishment.', kn: 'ಬೇರು ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ.' },
                    applicationMethod: { en: 'Basal Application', kn: 'ಬುಡ ಗೊಬ್ಬರ' },
                    sourceReference: 'ICAR / UAS Bengaluru POP',
                    documentedNpkKgPerHa: { nKgPerHa: 100, p2o5KgPerHa: 50, k2oKgPerHa: 50 },
                    cropDetailLink: '/crops/rice'
                  }
                ],
                conditional: [],
                restricted: [],
                insufficient: []
              },
              howToUse: {
                heading: { en: 'How & When to Use This Fertilizer', kn: 'ಈ ಗೊಬ್ಬರವನ್ನು ಹೇಗೆ ಬಳಸಬೇಕು?' },
                supportedMethods: [{ id: 'basal_application', en: 'Basal Application', kn: 'ಬುಡ ಗೊಬ್ಬರ' }],
                growthStageRecommendations: { en: 'Basal at sowing.', kn: 'ಬಿತ್ತನೆ ಸಮಯದಲ್ಲಿ.' },
                soilMoistureAndPlacement: { en: 'Apply in moist soil.', kn: 'ತೇವಾಂಶವಿರುವ ಮಣ್ಣಿನಲ್ಲಿ.' },
                restrictions: { en: 'Not for foliar spray.', kn: 'ಎಲೆ ಸಿಂಪಡಣೆಗೆ ಅಲ್ಲ.' }
              },
              calculatorContext: {
                canCalculateSolidQuantity: true,
                nutrientRatiosPct: { N: 18, P2O5: 46, K2O: 0 },
                missingInfoMessage: { en: 'Crop-specific application quantity requires soil test results and local agricultural guidance.', kn: 'ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಅಗತ್ಯವಿದೆ.' },
                source: 'AgroGuide Crop Database'
              },
              precautionsAndStorage: {
                safetyPrecautions: { en: 'Wear gloves.', kn: 'ಕೈಗವಸು ಧರಿಸಿ.' },
                storageGuidance: { en: 'Store dry.', kn: 'ಒಣ ಸ್ಥಳದಲ್ಲಿ ಇಡಿ.' },
                mixingCompatibility: { en: 'Do not mix with lime.', kn: 'ಸುಣ್ಣದೊಂದಿಗೆ ಬೆರೆಸಬೇಡಿ.' }
              },
              referenceInfo: { sourceReferences: ['FCO 1985', 'ICAR-IISS'], supervisedDemoMode: true }
            },
            chemicalControls: []
          }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return origFetch(url, opts);
      };

      const fileInput = document.querySelector('input[type="file"]');
      const bytes = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FAAhKDveksOjmAAAAAElFTkSuQmCC'), c => c.charCodeAt(0));
      const dt = new DataTransfer();
      dt.items.add(new File([bytes], 'dap.png', { type: 'image/png' }));
      fileInput.files = dt.files;
      fileInput.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 500));

      const analyzeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze') || b.innerText.includes('ವಿಶ್ಲೇಷಿಸಿ') || b.innerText.includes('Confirm'));
      analyzeBtn.click();
      await new Promise(r => setTimeout(r, 900));

      const body = document.body.innerText;
      const hasHero = body.includes('DAP') && body.includes('18-46-0');
      const hasUses = body.includes('What is this fertilizer used for?') || body.includes('ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವುದಕ್ಕಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ?');
      const hasCrops = body.includes('Suitable Crops and Plants') || body.includes('ಈ ಗೊಬ್ಬರವನ್ನು ಯಾವ ಬೆಳೆಗಳಿಗೆ ಬಳಸಬಹುದು?');
      const hasMissingMsg = body.includes('requires soil test results') || body.includes('ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಅಗತ್ಯವಿದೆ');

      // Test calculator safety rules
      const selects = Array.from(document.querySelectorAll('select'));
      const cropCalcSel = selects.find(s => Array.from(s.options).some(o => o.value === 'rice'));
      let calcBlockedWithoutNutrients = false;
      let blankNotTreatedAsZero = false;
      let oversupplyBlocked = false;
      let calcWorkedSafely = false;
      let coSuppliedNShown = false;
      let zeroTargetAccepted = false;
      if (cropCalcSel) {
        const selSetter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
        selSetter.call(cropCalcSel, 'rice');
        cropCalcSel.dispatchEvent(new Event('change', { bubbles: true }));
        await new Promise(r => setTimeout(r, 200));
        calcBlockedWithoutNutrients = document.body.innerText.includes('requires soil test results') || document.body.innerText.includes('ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಅಗತ್ಯವಿದೆ');

        const recNInput = document.querySelector('[data-testid="soil-rec-n"]');
        const recPInput = document.querySelector('[data-testid="soil-rec-p"]');
        const inpSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        if (recNInput && recPInput) {
          // 1. Blank N + 50 P2O5 -> MUST remain blocked (blank != 0!)
          inpSetter.call(recPInput, '50');
          recPInput.dispatchEvent(new Event('input', { bubbles: true }));
          recPInput.dispatchEvent(new Event('change', { bubbles: true }));
          await new Promise(r => setTimeout(r, 200));
          blankNotTreatedAsZero = document.body.innerText.includes('requires soil test results') || document.body.innerText.includes('ಮಣ್ಣು ಪರೀಕ್ಷಾ ವರದಿ ಅಗತ್ಯವಿದೆ');

          // 2. Explicit N=0 + P2O5=50 on DAP 18-46-0 -> BLOCKED due to Nitrogen oversupply conflict!
          inpSetter.call(recNInput, '0');
          recNInput.dispatchEvent(new Event('input', { bubbles: true }));
          recNInput.dispatchEvent(new Event('change', { bubbles: true }));
          await new Promise(r => setTimeout(r, 250));
          oversupplyBlocked = (document.body.innerText.includes('Blocked') || document.body.innerText.includes('ತಡೆಹಿಡಿಯಲಾಗಿದೆ'))
            && !document.body.innerText.includes('Estimated Product Quantity: 44')
            && !document.body.innerText.includes('ಅಂದಾಜು ಗೊಬ್ಬರ ಪ್ರಮಾಣ: 44');

          // 3. Safe N=100 + P2O5=50 -> computes 44.0 kg DAP & co-supplies N = 7.9 kg!
          inpSetter.call(recNInput, '100');
          recNInput.dispatchEvent(new Event('input', { bubbles: true }));
          recNInput.dispatchEvent(new Event('change', { bubbles: true }));
          await new Promise(r => setTimeout(r, 250));
          calcWorkedSafely = document.body.innerText.includes('44') || document.body.innerText.includes('43.9');
          coSuppliedNShown = document.body.innerText.includes('N = 7.9 kg') || document.body.innerText.includes('N = 7.9');

          // 4. Explicit zero targets (N=0, P2O5=0) -> 0.0 kg needed!
          inpSetter.call(recNInput, '0');
          recNInput.dispatchEvent(new Event('input', { bubbles: true }));
          recNInput.dispatchEvent(new Event('change', { bubbles: true }));
          inpSetter.call(recPInput, '0');
          recPInput.dispatchEvent(new Event('input', { bubbles: true }));
          recPInput.dispatchEvent(new Event('change', { bubbles: true }));
          await new Promise(r => setTimeout(r, 250));
          zeroTargetAccepted = document.body.innerText.includes('0.0 kg') || document.body.innerText.includes('0.0 ಕೆಜಿ');
        }
      }

      const hasActionBtns = Boolean(Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Read Aloud') || b.innerText.includes('ಓದಿ')))
        && Boolean(Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Print') || b.innerText.includes('ಮುದ್ರಿಸಿ')));
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      return { hasFertSlots, noLeafUnderside, hasHero, hasUses, hasCrops, hasMissingMsg, calcBlockedWithoutNutrients, blankNotTreatedAsZero, oversupplyBlocked, calcWorkedSafely, coSuppliedNShown, zeroTargetAccepted, hasActionBtns, overflow };
    })()`;

    const res = await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: expr });
    console.log('Chrome /scanner/fertilizer Check:', JSON.stringify(res.result.value));
    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chrome.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}, 2500);
