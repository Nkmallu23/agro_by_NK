function repairJson(jsonStr) {
  if (!jsonStr || typeof jsonStr !== 'string') return null;
  let str = jsonStr.trim();
  if (str.startsWith('```json')) str = str.replace(/^```json\s*/, '').replace(/\s*```$/, '');
  else if (str.startsWith('```')) str = str.replace(/^```\s*/, '').replace(/\s*```$/, '');

  // 1. Direct parse
  try { return JSON.parse(str); } catch (e) {}

  // 2. Remove trailing commas
  str = str.replace(/,\s*([\]}])/g, '$1');
  try { return JSON.parse(str); } catch (e) {}

  // 3. Repair unclosed quotes and brackets
  let inString = false;
  let escaped = false;
  const stack = [];

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escaped) {
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      escaped = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (!inString) {
      if (ch === '{') stack.push('}');
      else if (ch === '[') stack.push(']');
      else if (ch === '}' || ch === ']') {
        if (stack.length && stack[stack.length - 1] === ch) {
          stack.pop();
        }
      }
    }
  }

  let repaired = str;
  if (inString) repaired += '"';
  while (stack.length) {
    repaired += stack.pop();
  }

  repaired = repaired.replace(/,\s*([\]}])/g, '$1');
  try {
    return JSON.parse(repaired);
  } catch (e2) {
    // 4. Try regex block extraction
    const match = repaired.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return JSON.parse(match[0].replace(/,\s*([\]}])/g, '$1'));
      } catch (e3) {}
    }
    return null;
  }
}

// Test with truncated JSON
const sample = '{"category":"PLANT","diagnosis":{"problemName":{"en":"Early Blight","kn":"ಅರ್ಲಿ ಬ್ಲೈಟ್"},"confidence":0.92},"management":{"cultural":[{"en":"prune"';
const res = repairJson(sample);
console.log('Successfully repaired:', res !== null, res?.diagnosis?.problemName);
