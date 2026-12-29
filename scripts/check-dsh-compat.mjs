/**
 * [INPUT]: package.json and package-lock.json in the project root
 * [OUTPUT]: validates exact DSH compatibility and lock metadata
 * [POS]: release check for host compatibility declarations
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const manifest = read('package.json');
const lock = read('package-lock.json').packages[''];
const versions = manifest.engines.dsh.split(' || ');
assert.ok(versions.includes('0.4.0-rc.1') && versions.includes('0.4.0-rc.2'), 'Missing tested DSH version');
assert.ok(versions.every(v => /^\d+\.\d+\.\d+(?:-rc\.\d+)?$/.test(v)), 'Use exact host versions');
assert.equal(lock.version, manifest.version);
assert.deepEqual(lock.engines, manifest.engines);
assert.deepEqual(lock.peerDependencies, manifest.peerDependencies);
for (const [name, range] of Object.entries(manifest.peerDependencies || {})) {
  if (name.startsWith('@deepseek-ai/dsh-')) assert.equal(range, manifest.engines.dsh, name);
}
