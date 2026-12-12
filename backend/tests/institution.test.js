// Institution generalisation: free-text names, safe logos, tenant isolation guard.
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { normalizeInstitutionName, assertValidLogo } = require('../utils/institution');
const { requireOwnSchool, requireAdmin } = require('../middleware/auth');

test('institution names: any legitimate name is accepted and normalised', () => {
  assert.equal(normalizeInstitutionName('  Ateneo   de Manila  University '), 'Ateneo de Manila University');
  assert.equal(normalizeInstitutionName("St. Mary's Educational Institute, Inc."), "St. Mary's Educational Institute, Inc.");
  assert.equal(normalizeInstitutionName('Colégio São José – Elementary'), 'Colégio São José – Elementary');
  assert.equal(normalizeInstitutionName('Rotary Club of Quezon City (District 3780)'), 'Rotary Club of Quezon City (District 3780)');
});

test('institution names: empty, too short/long, markup and control chars are rejected', () => {
  for (const bad of ['', ' ', 'A', 'x'.repeat(151), '<script>alert(1)</script>', 'Name\u0000x', 'Name\nline']) {
    if (bad === 'Name\nline') { // newline collapses to a space (not an error)
      assert.equal(normalizeInstitutionName(bad), 'Name line');
      continue;
    }
    assert.throws(() => normalizeInstitutionName(bad), (e) => e.status === 400, JSON.stringify(bad));
  }
});

test('logos: optional; raster data-URIs only; SVG, remote URLs and oversize rejected', () => {
  assert.equal(assertValidLogo(''), null);
  assert.equal(assertValidLogo(undefined), null);
  const ok = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQ==';
  assert.equal(assertValidLogo(ok), ok);
  assert.throws(() => assertValidLogo('data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Lz48L3N2Zz4='), (e) => e.status === 400);
  assert.throws(() => assertValidLogo('https://evil.example/logo.png'), (e) => e.status === 400);
  assert.throws(() => assertValidLogo('data:text/html;base64,PGgxPg=='), (e) => e.status === 400);
  assert.throws(() => assertValidLogo('data:image/png;base64,' + 'A'.repeat(800 * 1024)), (e) => e.status === 400);
});

function run(mw, req) {
  const out = { called: false, status: null };
  mw(req, { status(c) { out.status = c; return this; }, json() { return this; } }, () => { out.called = true; });
  return out;
}

test('tenant isolation: /schools/:id requires the id inside the caller JWT', () => {
  assert.equal(run(requireOwnSchool, { params: { id: '7' }, school_id: 7 }).called, true);
  const other = run(requireOwnSchool, { params: { id: '8' }, school_id: 7 });
  assert.equal(other.called, false);
  assert.equal(other.status, 403);
});

test('judge tokens cannot use administrator-only school routes', () => {
  assert.equal(run(requireAdmin, { admin: { role: 'judge', school_id: 7 } }).status, 403);
  assert.equal(run(requireAdmin, { admin: { admin_id: 1, school_id: 7 } }).called, true);
});
