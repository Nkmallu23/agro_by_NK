const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const userDataDir = path.join(require('os').tmpdir(), 'agroguide_seed_report_cdp_' + Date.now());
const chrome = spawn(
  chromePath,
  ['--headless=new', '--remote-debugging-port=9228', '--user-data-dir=' + userDataDir, '--no-first-run', '--disable-gpu', 'http://localhost:5173/scanner/seed'],
  { stdio: 'ignore' }
);

setTimeout(async () => {
  try {
    const targets = await (await fetch('http://127.0.0.1:9228/json')).json();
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

    // Click the sample seed button to load an image, intercept /api/scanner/analyze with a deterministic SEED payload
    // so we test the complete SeedReportSection DOM & Germination Calculator in Chrome without burning extra Gemini quota
    const expr = `(async () => {
      const origFetch = window.fetch;
      window.fetch = async (url, opts) => {
        if (String(url).includes('/api/scanner/analyze')) {
          return new Response(JSON.stringify({
            success: true,
            isLiveAI: true,
            provider: 'Google Gemini Multimodal Vision (Browser Verification)',
            category: 'SEED',
            identifiedName: { en: 'Bengal Gram (Chickpea / Chana)', kn: 'ಕಡಲೆ ಕಾಳು' },
            confidence: 0.92,
            validation: { status: 'VALID_AGRICULTURAL', detectedCategory: 'SEED', confidence: 0.92 },
            seedAnalysis: {
              identifiedName: { en: 'Bengal Gram (Chickpea / Chana)', kn: 'ಕಡಲೆ ಕಾಳು' },
              seedIdentification: {
                commonName: { en: 'Bengal Gram (Chickpea / Chana)', kn: 'ಕಡಲೆ ಕಾಳು' },
                scientificName: 'Cicer arietinum',
                cropId: 'bengal_gram',
                cropCategory: 'pulses',
                cropCategoryName: { en: 'Pulses', kn: 'ದ್ವಿದಳ ಧಾನ್ಯಗಳು' },
                plantingMaterialLabel: { en: 'Agricultural Seed', kn: 'ಕೃಷಿ ಬಿತ್ತನೆ ಬೀಜ' },
                seedType: { en: 'Desi Chickpea Seed', kn: 'ದೇಸಿ ಕಡಲೆ ಬೀಜ' },
                visibleColour: { en: 'Natural brown', kn: 'ನೈಸರ್ಗಿಕ ಕಂದು' },
                visibleShape: { en: 'Angular beaked', kn: 'ಕೋನೀಯ ಆಕಾರ' },
                surfaceTexture: { en: 'Slightly wrinkled', kn: 'ಸ್ವಲ್ಪ ಸುಕ್ಕು' },
                sizeVariation: { en: 'Uniform', kn: 'ಸಮಾನ' },
                seedCoatCharacteristics: { en: 'Intact', kn: 'ಸದೃಢ' },
                alternativeIdentities: [],
                identificationEvidence: { en: 'Angular beaked morphology.', kn: 'ಕೋನೀಯ ಆಕಾರ.' },
                modelConfidence: 0.92,
                varietyDisclaimer: { en: 'Exact hybrid or certified variety cannot be confirmed from seed appearance alone.', kn: 'ತಳಿಯನ್ನು ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.' }
              },
              overallVisualQuality: {
                classification: 'GOOD_VISUAL_APPEARANCE',
                label: { en: 'Good Visual Appearance', kn: 'ಉತ್ತಮ ದೃಶ್ಯ ಗುಣಮಟ್ಟ' },
                summary: { en: 'Seeds appear generally intact.', kn: 'ಬೀಜಗಳು ಸದೃಢವಾಗಿವೆ.' },
                screeningDisclaimer: { en: 'Visual screening category only — NOT an official certification grade.', kn: 'ದೃಶ್ಯ ತಪಾಸಣೆ ಮಾತ್ರ.' }
              },
              visualQualityAssessment: [
                { key: 'brokenSeeds', label: { en: 'Broken Seeds', kn: 'ಒಡೆದ ಬೀಜಗಳು' }, status: 'NO_VISIBLE_DEFECT', evidence: { en: 'Intact.', kn: 'ಸದೃಢ.' } }
              ],
              visibleSampleCounts: {
                countingAvailable: false,
                unavailabilityReason: { en: 'Overlapping seeds.', kn: 'ಒಂದರ ಮೇಲೊಂದು ಬಿದ್ದಿವೆ.' },
                sampleScopeNote: { en: 'Applies only to examined sample.', kn: 'ಮಾದರಿಗೆ ಮಾತ್ರ.' }
              },
              packetLabelAnalysis: {
                packetDetected: true,
                cropName: 'Bengal Gram',
                brand: 'KSSC',
                varietyOrHybrid: 'JG-11',
                lotNumber: 'KA-2026-01',
                declaredGermination: '85%',
                consistencyNote: { en: 'Label-declared only.', kn: 'ಲೇಬಲ್ ಘೋಷಿತ.' }
              },
              scientificLimitations: [
                { key: 'exactGerminationPercentage', en: 'Exact Germination Percentage', kn: 'ನಿಖರ ಮೊಳಕೆ %', status: 'Requires testing', statusKn: 'ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ' }
              ],
              testingGuidance: [
                { key: 'home_germination', en: { title: 'Basic Germination Test', detail: 'Test 100 seeds.' }, kn: { title: 'ಮೊಳಕೆ ಪರೀಕ್ಷೆ', detail: '100 ಬೀಜ ಪರೀಕ್ಷಿಸಿ.' } }
              ],
              sowingGuidance: {
                cropId: 'bengal_gram',
                season: { en: 'Rabi (Oct–Nov)', kn: 'ರಬಿ' },
                seedRate: { en: '25–30 kg/acre', kn: '25–30 ಕೆಜಿ/ಎಕರೆ' },
                storage: { en: 'Dry airtight container.', kn: 'ಒಣ ಡಬ್ಬಿ.' },
                commonSeedAndSeedlingProblems: [{ id: 'bengal_gram_fusarium_wilt', name: { en: 'Fusarium Wilt', kn: 'ಸೊರಗು ರೋಗ' } }],
                links: { cropDetail: '/crops/bengal_gram', cropDiseases: '/crop-diseases?crop=bengal_gram' }
              },
              safetyAdvisory: { en: 'Supervised Demonstration Mode active.', kn: 'ಮೇಲ್ವಿಚಾರಣಾ ಪ್ರದರ್ಶನ ಮೋಡ್ ಸಕ್ರಿಯವಾಗಿದೆ.' }
            },
            chemicalControls: []
          }), { status: 200, headers: { 'Content-Type': 'application/json' } });
        }
        return origFetch(url, opts);
      };

      const fileInput = document.querySelector('input[type="file"]');
      if (!fileInput) return { error: 'file input not found' };
      const bytes = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFUlEQVR42mNk+M9Qz0AEYBxVSF+FAAhKDveksOjmAAAAAElFTkSuQmCC'), c => c.charCodeAt(0));
      const dt = new DataTransfer();
      dt.items.add(new File([bytes], 'chickpea.png', { type: 'image/png' }));
      fileInput.files = dt.files;
      fileInput.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 500));
      const analyzeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Analyze') || b.innerText.includes('ವಿಶ್ಲೇಷಿಸಿ') || b.innerText.includes('Confirm'));
      if (!analyzeBtn) return { error: 'analyze button not found', btns: Array.from(document.querySelectorAll('button')).map(b => b.innerText).slice(0, 15) };
      analyzeBtn.click();
      await new Promise(r => setTimeout(r, 900));

      const text = document.body.innerText;
      const hasSeedHero = text.includes('Bengal Gram (Chickpea / Chana)') && text.includes('Cicer arietinum') && !text.includes('Healthy Seeds');
      const hasQualityBanner = text.includes('GOOD_VISUAL_APPEARANCE');
      const hasRequiresTesting = text.includes('Requires testing') || text.includes('ಪರೀಕ್ಷೆ ಅಗತ್ಯವಿದೆ');
      const hasPacket = text.includes('KA-2026-01') && text.includes('JG-11');
      const hasSowing = text.includes('25–30 kg/acre') && text.includes('Rabi');

      // Test Germination Calculator (84 / 100 = 84.0%)
      const numInputs = Array.from(document.querySelectorAll('input[type="number"]'));
      let calcPct = false;
      if (numInputs.length >= 2) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(numInputs[0], '100');
        numInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        numInputs[0].dispatchEvent(new Event('change', { bubbles: true }));
        setter.call(numInputs[1], '84');
        numInputs[1].dispatchEvent(new Event('input', { bubbles: true }));
        numInputs[1].dispatchEvent(new Event('change', { bubbles: true }));
        await new Promise(r => setTimeout(r, 300));
        calcPct = document.body.innerText.includes('84.0%');
      }
      const overflow = document.documentElement.scrollWidth > window.innerWidth;
      return { hasSeedHero, hasQualityBanner, hasRequiresTesting, hasPacket, hasSowing, calcPct, overflow };
    })()`;

    const res = await send('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: expr });
    console.log('Chrome Seed Report & Calculator Check:', JSON.stringify(res.result.value));
    ws.close();
  } catch (e) {
    console.error(e);
  } finally {
    chrome.kill();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}, 2500);
