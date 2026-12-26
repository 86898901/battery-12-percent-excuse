const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');

function runEntry(t) {
  const directory = mkdtempSync(join(__dirname, 'output-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: directory },
  });
  return { stdout, file: readFileSync(join(directory, 'entry.txt')) };
}

test('entry.txt contains one nonblank line ending in a single LF', (t) => {
  const line = runEntry(t).file.toString('utf8');
  assert.match(line, /^[^\r\n]+\n$/);
  assert.ok(line.trim());
});

test('the excuse fits within 60 characters before the newline', (t) => {
  const line = runEntry(t).file.toString('utf8').slice(0, -1);
  assert.ok([...line].length <= 60);
});

test('stdout matches entry.txt byte for byte', (t) => {
  const { stdout, file } = runEntry(t);
  assert.deepEqual(stdout, file);
});
