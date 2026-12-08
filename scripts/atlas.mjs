#!/usr/bin/env node
// @ts-check
// The map of testing: check its laws, or ask it what gets past you. Node 18+, no dependencies.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** @typedef {{ id: string, name: string, at: string, harm: number }} Failure */
/** @typedef {{ id: string, name: string, group: string, cost: number, runsIn: string[], judgedBy: string[], leaves: string[], sees: string[], mayMeet: string[], blindTo: string[], taughtIn: string[] }} Technique */
/** @typedef {{ places: Record<string,string>, settings: Record<string,{name:string,reaches:string[]}>, oracles: Record<string,string>, evidence: Record<string,{name:string,informs:string[]}>,
 *   decisions: Record<string,string>, failures: Failure[], techniques: Technique[], traps: {id:string,says:string,law:string,hides:string[],brokenBy:string[],source?:string}[],
 *   incidents: {id:string,name:string,what:string,cameAs:string[],source:string}[], steps: {id:string,name:string,takes:string[],gives:string[],page:string}[], artefacts: Record<string,string>, singleLine: Record<string,string>, alsoOnTheMap: Record<string,string> }} Domain */
/** @typedef {{ law: string, message: string }} Breach */

/** @param {any} raw @returns {Domain} */
export const domain = (raw) => ({ ...raw, failures: raw.failures.map((/** @type {any[]} */ [id, name, at, harm]) => ({ id, name, at, harm })) });

/**
 * Check laws M1 to M8 on a map. Pure.
 * @param {Domain} d @param {any} contract @param {Set<string>} sources @returns {Breach[]}
 */
export function checkMap(d, contract, sources) {
  /** @type {Breach[]} */ const out = [];
  /** @param {string} law @param {string} message */
  const breach = (law, message) => out.push({ law, message });
  /** @type {Record<string, string[]>} */ const ids = {
    Place: Object.keys(d.places), Setting: Object.keys(d.settings), Failure: d.failures.map((f) => f.id), Technique: d.techniques.map((t) => t.id), Oracle: Object.keys(d.oracles),
    Evidence: Object.keys(d.evidence), Decision: Object.keys(d.decisions), Trap: d.traps.map((t) => t.id), Incident: d.incidents.map((i) => i.id), Step: d.steps.map((s) => s.id), Artefact: Object.keys(d.artefacts),
  };
  for (const [type, list] of Object.entries(ids)) for (const x of list) if (list.indexOf(x) !== list.lastIndexOf(x)) breach('M1', `${type} "${x}" is defined twice`);

  // M1: every relation joins the types the contract declares, within its bounds.
  /** @type {Record<string, [string, string[]][]>} */ const edges = {
    livesAt: d.failures.map((f) => [f.id, [f.at]]), reaches: Object.entries(d.settings).map(([k, s]) => [k, s.reaches]), informs: Object.entries(d.evidence).map(([k, e]) => [k, e.informs]),
    ...Object.fromEntries(/** @type {const} */ (['runsIn', 'sees', 'mayMeet', 'blindTo', 'judgedBy', 'leaves', 'taughtIn']).map((r) => [r, d.techniques.map((t) => [t.id, t[r]])])),
    hides: d.traps.map((t) => [t.id, t.hides]), brokenBy: d.traps.map((t) => [t.id, t.brokenBy]), cameAs: d.incidents.map((i) => [i.id, i.cameAs]), takes: d.steps.map((s) => [s.id, s.takes]), gives: d.steps.map((s) => [s.id, s.gives]),
  };
  for (const [name, sig] of Object.entries(contract.relations)) {
    if (!edges[name]) { breach('M1', `relation ${name} has no edges`); continue; }
    for (const [from, tos] of edges[name]) {
      if (tos.length < sig.min || (sig.max && tos.length > sig.max)) breach('M1', `${from} has ${tos.length} "${name}" edges`);
      if (new Set(tos).size !== tos.length) breach('M1', `${from} repeats a "${name}" edge`);
      if (sig.to !== 'Page') for (const to of tos) if (!ids[sig.to].includes(to)) breach('M1', `${from} ${name} ${to}: not a ${sig.to}`);
    }
  }
  const tech = new Map(d.techniques.map((t) => [t.id, t]));
  for (const f of d.failures) {
    const by = d.techniques.filter((t) => t.sees.includes(f.id));
    if (by.length === 0) breach('M2', `nothing sees "${f.id}"`);
    const differ = by.some((a) => by.some((b) => a !== b && (!b.judgedBy.every((o) => a.judgedBy.includes(o)) || !b.runsIn.every((s) => a.runsIn.includes(s)))));
    if (f.harm === 3 && !differ && !d.singleLine[f.id]) breach('M2', `"${f.id}" cannot be undone and only ${by.map((t) => t.id).join(', ') || 'nothing'} sees it`);
  }
  for (const t of d.techniques) {
    const reach = new Set(t.runsIn.flatMap((s) => d.settings[s]?.reaches ?? []));
    for (const id of [...t.sees, ...t.mayMeet]) { const f = d.failures.find((x) => x.id === id); if (f && !reach.has(f.at)) breach('M3', `${t.id} claims "${id}", but ${t.runsIn.join(' or ')} does not reach ${f.at}`); }
    for (const id of t.blindTo) if (t.sees.includes(id) || t.mayMeet.includes(id)) breach('M4', `${t.id} both finds and is blind to "${id}"`);
    for (const id of t.mayMeet) if (t.sees.includes(id)) breach('M4', `${t.id} lists "${id}" as both sees and mayMeet`);
    if (!t.leaves.some((e) => (d.evidence[e]?.informs ?? []).length)) breach('M5', `${t.id} reaches no decision`);
  }
  for (const dec of ids.Decision) if (!Object.values(d.evidence).some((e) => e.informs.includes(dec))) breach('M5', `no evidence informs "${dec}"`);
  for (const a of ids.Artefact) {
    if (!d.steps.some((s) => s.gives.includes(a))) breach('M6', `nobody gives "${a}"`);
    if (!d.steps.some((s) => s.takes.includes(a))) breach('M6', `nobody takes "${a}"`);
  }
  if (d.steps.length) {
    const next = (/** @type {string} */ id) => d.steps.filter((s) => s.takes.some((a) => d.steps.find((x) => x.id === id)?.gives.includes(a))).map((s) => s.id);
    const seen = new Set(); const queue = next(d.steps[0].id);
    while (queue.length) { const s = /** @type {string} */ (queue.pop()); if (!seen.has(s)) { seen.add(s); queue.push(...next(s)); } }
    for (const s of d.steps) if (!seen.has(s.id)) breach('M6', `the process never comes back to "${s.id}"`);
  }
  for (const t of d.traps) {
    for (const f of t.hides) if (!t.brokenBy.some((b) => tech.get(b)?.sees.includes(f))) breach('M7', `trap "${t.id}" hides "${f}" and nothing that breaks the trap sees it`);
    if (t.source && !sources.has(t.source)) breach('M8', `trap "${t.id}" cites ${t.source}, which is not listed`);
  }
  for (const i of d.incidents) if (!sources.has(i.source)) breach('M8', `incident "${i.id}" has no listed source`);
  return out;
}

/**
 * What gets past these techniques, and what to add next: most harm newly seen per unit of cost.
 * @param {Domain} d @param {string[]} have @param {string[]} [skip] failures that do not apply to this product
 */
export function gaps(d, have, skip = []) {
  const mine = d.techniques.filter((t) => have.includes(t.id));
  const relevant = d.failures.filter((f) => !skip.includes(f.id));
  const seen = relevant.filter((f) => mine.some((t) => t.sees.includes(f.id)));
  const luck = relevant.filter((f) => !seen.includes(f) && mine.some((t) => t.mayMeet.includes(f.id)));
  const open = relevant.filter((f) => !seen.includes(f) && !luck.includes(f));
  const weight = (/** @type {Technique} */ t) => [...luck, ...open].filter((f) => t.sees.includes(f.id)).reduce((n, f) => n + f.harm * f.harm, 0) / t.cost;
  const next = d.techniques.filter((t) => !have.includes(t.id) && weight(t) > 0).sort((a, b) => weight(b) - weight(a) || a.id.localeCompare(b.id));
  return { seen, luck, open, next };
}

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  /** @param {string} p */
  const json = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));
  const d = domain(json('research/domain.json'));
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'check') {
    const sources = new Set([...readFileSync(join(ROOT, 'wiki/SOURCES.md'), 'utf8').matchAll(/^\| (S\d+) \|/gm)].map((m) => m[1]));
    const breaches = checkMap(d, json('research/contract.json'), sources);
    const known = new Set([...d.failures, ...d.techniques, ...d.traps].map((x) => x.id));
    let items = 0; let excluded = 0;
    for (const y of json('research/yardsticks.json').yardsticks) for (const [ref, title, target] of y.items) {
      items += 1;
      if (target.startsWith('-')) { excluded += 1; if (target.length < 12) breaches.push({ law: 'M9', message: `${y.id} ${ref} ${title}: excluded without a reason` }); continue; }
      for (const t of target.split(' + ')) if (!known.has(t) && !existsSync(join(ROOT, t))) breaches.push({ law: 'M9', message: `${y.id} ${ref} ${title}: "${t}" is neither a page nor a node` });
    }
    const pages = new Set([...d.techniques.flatMap((t) => t.taughtIn), ...d.steps.map((s) => s.page), ...Object.keys(d.alsoOnTheMap)]);
    for (const p of pages) if (!existsSync(join(ROOT, p))) breaches.push({ law: 'M10', message: `${p} is on the map and does not exist` });
    for (const s of readdirSync(join(ROOT, 'skills'))) { const r = join(ROOT, 'skills', s, 'references'); if (existsSync(r)) for (const f of readdirSync(r)) if (!pages.has(`skills/${s}/references/${f}`)) breaches.push({ law: 'M10', message: `skills/${s}/references/${f} is not on the map` }); }
    const n = d.techniques.reduce((k, t) => k + t.sees.length + t.mayMeet.length + t.blindTo.length, 0);
    console.log(`${d.failures.length} failures, ${d.techniques.length} techniques, ${n} sight lines, ${d.traps.length} traps, ${d.incidents.length} incidents; ${items} yardstick items, ${excluded} excluded with a reason`);
    for (const b of breaches) console.log(`  ${b.law}  ${b.message}`);
    console.log(breaches.length ? `${breaches.length} breaches` : 'all ten laws hold');
    process.exit(breaches.length ? 1 : 0);
  } else if (cmd === 'gaps') {
    const arg = (/** @type {string} */ k) => { const i = rest.indexOf(k); return i < 0 ? [] : (rest[i + 1] ?? '').split(',').filter(Boolean); };
    const have = arg('--have'); const skip = arg('--skip');
    const bad = [...have.filter((h) => !d.techniques.some((t) => t.id === h)), ...skip.filter((s) => !d.failures.some((f) => f.id === s))];
    if (!have.length || bad.length) { console.error(bad.length ? `unknown: ${bad.join(', ')}` : 'usage: atlas gaps --have unit,journeys [--skip aiquality,aiharm]'); console.error(`techniques: ${d.techniques.map((t) => t.id).join(' ')}`); process.exit(3); }
    const g = gaps(d, have, skip);
    console.log(`seen ${g.seen.length} · only with luck ${g.luck.length} · gets past you ${g.open.length}\n\nGets past you, worst first`);
    for (const f of [...g.open].sort((a, b) => b.harm - a.harm)) console.log(`  ${'!'.repeat(f.harm).padEnd(3)} ${f.name}  (${d.places[f.at].toLowerCase()})`);
    console.log('\nBest next additions: harm newly seen for the effort');
    for (const t of g.next.slice(0, 5)) console.log(`  ${t.name}  → ${t.taughtIn[0]}`);
    console.log('\nThe map holds judgements, not measurements. Skip what does not apply to your product.');
  } else if (cmd === 'why') {
    const f = d.failures.find((x) => x.id === rest[0]);
    if (!f) { console.error(`failures: ${d.failures.map((x) => x.id).join(' ')}`); process.exit(3); }
    const list = (/** @type {'sees'|'mayMeet'|'blindTo'} */ r) => d.techniques.filter((t) => t[r].includes(f.id)).map((t) => t.name).join('; ') || 'none listed';
    console.log(`${f.name}\nlives: ${d.places[f.at]}\nsees it: ${list('sees')}\nmay meet it: ${list('mayMeet')}\nexpected to, but blind: ${list('blindTo')}`);
  } else {
    console.log('atlas check | atlas gaps --have unit,journeys [--skip …] | atlas why <failure>');
    process.exit(cmd ? 3 : 0);
  }
}
