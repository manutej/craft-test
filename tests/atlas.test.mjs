// @ts-check
// Each law of the map has to be able to fail.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { checkMap, domain, gaps } from '../scripts/atlas.mjs';

/** @param {string} f */
const json = (f) => JSON.parse(readFileSync(new URL(`../research/${f}`, import.meta.url), 'utf8'));
const sources = new Set([...readFileSync(new URL('../wiki/SOURCES.md', import.meta.url), 'utf8').matchAll(/^\| (S\d+) \|/gm)].map((m) => m[1]));
const fresh = () => domain(json('domain.json'));
/** @param {import('../scripts/atlas.mjs').Domain} d @param {string} id */
const t = (d, id) => /** @type {import('../scripts/atlas.mjs').Technique} */ (d.techniques.find((x) => x.id === id));

test('the map keeps its laws', () => assert.deepEqual(checkMap(fresh(), json('contract.json'), sources), []));

/** @type {[string, (d: import('../scripts/atlas.mjs').Domain) => void, RegExp][]} */
const faults = [
  ['an edge to the wrong type', (d) => t(d, 'unit').sees.push('desk'), /M1 unit sees desk: not a Failure/],
  ['an id defined twice', (d) => d.failures.push({ ...d.failures[0] }), /M1 Failure "ambiguous" is defined twice/],
  ['a technique with no blind spot', (d) => { t(d, 'unit').blindTo = []; }, /M1 unit has 0 "blindTo" edges/],
  ['a failure nobody sees', (d) => d.failures.push({ id: 'new', name: 'n', at: 'code', harm: 1 }), /M2 nothing sees "new"/],
  ['one line of defence for something irreversible', (d) => { d.singleLine = {}; }, /M2 "restore" cannot be undone/],
  ['a claim the setting cannot reach', (d) => t(d, 'unit').sees.push('partial'), /M3 unit claims "partial", but process does not reach deploy/],
  ['seeing and being blind at once', (d) => t(d, 'unit').blindTo.push('rule'), /M4 unit both finds and is blind to "rule"/],
  ['a decision without evidence', (d) => { d.decisions.sleep = 'sleep on it'; }, /M5 no evidence informs "sleep"/],
  ['an artefact nobody takes', (d) => { d.artefacts.binder = 'a binder'; d.steps[0].gives.push('binder'); }, /M6 nobody takes "binder"/],
  ['a process that does not close', (d) => { d.steps[7].gives = ['request']; d.steps[0].takes = ['changedmap']; }, /M6 the process never comes back/],
  ['a trap that nothing opens', (d) => d.traps[0].hides.push('tail'), /M7 trap "green" hides "tail"/],
  ['an incident without a source', (d) => { d.incidents[0].source = 'S99'; }, /M8 incident "crowdstrike"/],
];
for (const [name, edit, expected] of faults) test(`the laws catch ${name}`, () => { const d = fresh(); edit(d); assert.match(checkMap(d, json('contract.json'), sources).map((b) => `${b.law} ${b.message}`).join('\n'), expected); });

test('gaps: having everything leaves nothing open; adding the top suggestion always closes something', () => {
  const d = fresh();
  assert.equal(gaps(d, d.techniques.map((x) => x.id)).open.length, 0);
  let have = ['unit', 'mocked', 'journeys'];
  for (let i = 0; i < 60; i += 1) {
    const g = gaps(d, have);
    if (!g.next.length) { assert.equal(g.open.length + g.luck.length, 0); return; }
    have = [...have, g.next[0].id];
    assert.ok(gaps(d, have).seen.length > g.seen.length);
  }
  assert.fail('never finished');
});
