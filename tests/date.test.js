import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { localYmd, localDatetimeValue, toApiDate, toDatetimeLocal } from '../src/utils/date.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

test('localYmd formats YYYY-MM-DD in local time', () => {
  const sample = new Date(2026, 6, 16, 1, 15, 0); // July 16, 2026 01:15 local
  assert.equal(localYmd(sample), '2026-07-16');
});

test('localDatetimeValue formats YYYY-MM-DDTHH:mm', () => {
  const sample = new Date(2026, 6, 16, 22, 5, 0);
  assert.equal(localDatetimeValue(sample), '2026-07-16T22:05');
});

test('toApiDate normalizes Date, zoned ISO, and local strings to UTC ISO', () => {
  assert.equal(toApiDate(''), '');
  assert.equal(toApiDate(null), null);
  assert.equal(toApiDate('2026-07-16T18:30:00.000Z'), '2026-07-16T18:30:00.000Z');
  assert.equal(toApiDate('2026-07-16T00:00:00+05:30'), '2026-07-15T18:30:00.000Z');
  const fromDate = toApiDate(new Date('2026-07-16T10:00:00.000Z'));
  assert.equal(fromDate, '2026-07-16T10:00:00.000Z');
});

test('toDatetimeLocal handles empty and invalid inputs safely', () => {
  assert.equal(toDatetimeLocal(''), '');
  assert.equal(toDatetimeLocal(null), '');
  assert.match(toDatetimeLocal('2026-07-16T10:00:00.000Z'), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
});

test('vercel.json preserves SPA fallback rewrite', () => {
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(rootDir, 'vercel.json'), 'utf8'));
  assert.ok(Array.isArray(vercelCfg.rewrites));
  assert.deepEqual(vercelCfg.rewrites[0], {
    source: '/(.*)',
    destination: '/index.html',
  });
});
