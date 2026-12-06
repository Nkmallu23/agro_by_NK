const { execSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
const commands = [
  'node scripts/check-i18n-parity.js',
  'node tests/integration.test.js',
  'node tests/scanner-safety.test.js',
  'node tests/advisory-safety.test.js',
  'node tests/assistant.test.js'
];

for (const cmd of commands) {
  console.log(`\n>>> Running: ${cmd}`);
  execSync(cmd, { cwd: root, stdio: 'inherit' });
}

console.log('\nALL CONSOLIDATED TEST SUITES & I18N CHECKS PASSED!');
