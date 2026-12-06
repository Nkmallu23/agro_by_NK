const en = require('../frontend/src/i18n/en.js').default || require('../frontend/src/i18n/en.js');
const kn = require('../frontend/src/i18n/kn.js').default || require('../frontend/src/i18n/kn.js');

function getKeys(obj, prefix = '') {
  let keys = [];
  for (const k of Object.keys(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
      keys = keys.concat(getKeys(obj[k], full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

const enKeys = new Set(getKeys(en));
const knKeys = new Set(getKeys(kn));

const missingInKn = [...enKeys].filter((k) => !knKeys.has(k));
const missingInEn = [...knKeys].filter((k) => !enKeys.has(k));

console.log('Total English Keys:', enKeys.size);
console.log('Total Kannada Keys:', knKeys.size);

if (missingInKn.length > 0) {
  console.log('\nKeys in EN but missing in KN (' + missingInKn.length + '):');
  missingInKn.forEach((k) => console.log('  -', k));
  process.exit(1);
}
if (missingInEn.length > 0) {
  console.log('\nKeys in KN but missing in EN (' + missingInEn.length + '):');
  missingInEn.forEach((k) => console.log('  -', k));
  process.exit(1);
}

console.log('\nAll English keys exist in Kannada!');
console.log('All Kannada keys exist in English!');
