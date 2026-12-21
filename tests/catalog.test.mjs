import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const out = mkdtempSync(join(tmpdir(), 'edliz-test-'));
function loadCatalog() {
  try {
    execFileSync(process.execPath, [require.resolve('typescript/bin/tsc'),
      'src/data/medications.ts', '--outDir', out, '--module', 'commonjs',
      '--target', 'es2020', '--skipLibCheck'], { stdio: 'inherit' });
    return require(join(out, 'data/medications.js'));
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
}
const { MEDICATIONS, EMERGENCY_MEDICATIONS, filterMedications } = loadCatalog();

test('unique records with edition and reference', () => {
  assert.equal(new Set(MEDICATIONS.map(m => m.slug)).size, MEDICATIONS.length);
  for (const m of MEDICATIONS) assert.ok(m.slug && m.edition && m.edlizReference, m.name);
});
test('both emergency views include all flagged medicines across categories', () => {
  const flagged = MEDICATIONS.filter(m => m.isEmergency);
  assert.equal(flagged.length, 13);
  assert.deepEqual(EMERGENCY_MEDICATIONS, flagged);
  assert.deepEqual(filterMedications('', 'emergency'), flagged);
  assert.ok(filterMedications('salbutamol', 'emergency').length);
});
test('alias search respects category and reset', () => {
  assert.deepEqual(filterMedications(' PANADOL ', 'analgesics').map(m => m.slug), ['paracetamol']);
  assert.deepEqual(filterMedications('Panadol', 'emergency'), []);
  assert.deepEqual(filterMedications('', 'all'), MEDICATIONS);
});
