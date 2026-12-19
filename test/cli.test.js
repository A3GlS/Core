import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const run = (...args) => spawnSync(process.execPath,['src/cli.js',...args],{cwd:root,encoding:'utf8'});

test('healthy example exits zero', () => {
  const result = run('examples/healthy.md');
  assert.equal(result.status,0);
  assert.match(result.stdout,/0 finding/);
});
test('problematic example emits three findings as JSON and exits one', () => {
  const result = run('--json','examples/problematic.md');
  assert.equal(result.status,1);
  const report = JSON.parse(result.stdout);
  assert.equal(report.schemaVersion,1);
  assert.equal(report.totalFindings,3);
  assert.deepEqual(report.files[0].findings.map(f => f.rule),['DP005','DP001','DP002']);
});
test('equivalent paths are scanned once and keep the first spelling', () => {
  const first = './examples/problematic.md';
  const result = run('--json',first,'examples/healthy.md','examples/problematic.md');
  assert.equal(result.status,1);
  const report = JSON.parse(result.stdout);
  assert.deepEqual(report.files.map(entry => entry.file),[first,'examples/healthy.md']);
  assert.equal(report.totalFindings,3);
});
test('invalid options, missing files and unsupported extensions exit two', () => {
  for (const args of [[],['--unknown'],['--require','fish','examples/healthy.md'],['missing.md'],['package.json']]) {
    const result = run(...args);
    assert.equal(result.status,2);
    assert.match(result.stderr,/DocMtrix:/);
  }
});
test('help and rule listing are available', () => {
  assert.equal(run('--help').status,0);
  assert.match(run('--list-rules').stdout,/DP005/);
});
