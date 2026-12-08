#!/usr/bin/env node
// @ts-check
// optest: check a composition plan, list what must be tested, and locate a failure. Node 18+, no dependencies, no network.
import { readFileSync } from 'node:fs';
import { checkPlan, economics, locate, obligations, shapeErrors, verdictsFrom } from './lib.mjs';

const HELP = `optest <command>

  check  <plan.json>                  what is mistyped, unfed, lost at a boundary or untested   exit 1 errors, 2 gaps, 0 clean
  plan   <plan.json> [--cases N]      the obligations, cheapest first, and the case count
  locate <plan.json> <results.json>   the smallest place the evidence points to                 exit 1 suspects, 2 not all checked, 0 all pass

results.json maps each check name in the plan to "pass", "fail" or "skip". A check with no result counts as not run.
If a check ran several times, write the worst result. Exit 3: the input is not usable.`;

/** @param {string} msg @returns {never} */
function refuse(msg) {
  console.error(`optest: ${msg}`);
  process.exit(3);
}
/** @param {string|undefined} file @returns {unknown} */
function read(file) {
  if (!file) refuse('a file is missing. Run "optest help".');
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    refuse(`${file}: ${e instanceof Error ? e.message : String(e)}`);
  }
}
/** @param {string|undefined} file @returns {import('./lib.mjs').Plan} */
function readPlan(file) {
  const p = read(file);
  const bad = shapeErrors(p);
  if (bad.length) refuse(`${file} is not a plan:\n  ${bad.join('\n  ')}`);
  return /** @type {import('./lib.mjs').Plan} */ (p);
}

const [cmd, ...rest] = process.argv.slice(2);

if (cmd === 'check') {
  const plan = readPlan(rest[0]);
  const found = checkPlan(plan);
  for (const level of /** @type {const} */ (['error', 'gap', 'note'])) {
    for (const f of found.filter((x) => x.level === level)) console.log(`${level.padEnd(5)}  ${f.at}\n       ${f.message}`);
  }
  const errors = found.filter((f) => f.level === 'error').length;
  const gaps = found.filter((f) => f.level === 'gap').length;
  console.log(`\n${obligations(plan).length} obligations, ${errors} errors, ${gaps} gaps`);
  process.exit(errors ? 1 : gaps ? 2 : 0);
} else if (cmd === 'plan') {
  const plan = readPlan(rest[0]);
  const i = rest.indexOf('--cases');
  const n = i < 0 ? 5 : Number(rest[i + 1]);
  if (!Number.isInteger(n) || n < 1) refuse('--cases needs a whole number above 0');
  const order = ['box', 'seam', 'stand-in', 'whole', 'only-whole'];
  const obs = obligations(plan).sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind) || b.at.split('/').length - a.at.split('/').length);
  obs.forEach((o, k) => console.log(`${String(k + 1).padStart(3)}. ${o.id}\n     ${o.checks.join(', ') || 'NO CHECK'}`));
  const e = economics(plan, () => n);
  console.log(`\nAt ${n} cases for each part: up to ${e.throughTheTop} combinations through the top, or ${e.byParts} checks on parts, seams and wholes.`);
  console.log('The second number covers as much only where the seams carry everything the parts share.');
} else if (cmd === 'locate') {
  const plan = readPlan(rest[0]);
  const errors = checkPlan(plan).filter((f) => f.level === 'error');
  if (errors.length) refuse(`the plan has ${errors.length} errors, so a location would mean nothing. Run "optest check" first.\n  ${errors.map((f) => `${f.at}: ${f.message}`).join('\n  ')}`);
  const raw = read(rest[1]);
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) refuse(`${rest[1]}: needs an object of check names and results`);
  const results = /** @type {Record<string, 'pass'|'fail'|'skip'>} */ (raw);
  for (const [k, r] of Object.entries(results)) if (typeof r !== 'string' || !['pass', 'fail', 'skip'].includes(r)) refuse(`${rest[1]}: "${k}" is ${JSON.stringify(r)}; use "pass", "fail" or "skip"`);
  const named = new Set(obligations(plan).flatMap((o) => o.checks));
  const strays = Object.keys(results).filter((k) => !named.has(k));
  if (strays.length) console.log(`not in the plan, ignored: ${strays.join(', ')}`);
  const verdicts = verdictsFrom(plan, results);
  const suspects = locate(plan, verdicts);
  for (const s of suspects) console.log(`${s.kind.padEnd(11)} ${s.at}\n            ${s.why}`);
  const blind = Object.entries(verdicts).filter(([, v]) => v === 'none').map(([id]) => id);
  if (blind.length) console.log(`not checked: ${blind.join(', ')}`);
  const failedStray = strays.filter((k) => results[k] === 'fail');
  if (failedStray.length) console.log(`FAILED but not in the plan: ${failedStray.join(', ')}`);
  if (!suspects.length && !blind.length && !failedStray.length) console.log('every obligation has a passing check');
  process.exit(suspects.length || failedStray.length ? 1 : blind.length ? 2 : 0);
} else {
  console.log(HELP);
  process.exit(cmd === undefined || cmd === 'help' || cmd === '--help' ? 0 : 3);
}
