// @ts-check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const OP = new URL('../skills/operadic-testing/', import.meta.url);
// tests/mutate.mjs points this at a copy with a planted bug.
const lib = process.env.OPTEST_SCRIPTS ? `file://${process.env.OPTEST_SCRIPTS}/lib.mjs` : new URL('scripts/lib.mjs', OP).href;
const cli = process.env.OPTEST_SCRIPTS ? `${process.env.OPTEST_SCRIPTS}/optest.mjs` : fileURLToPath(new URL('scripts/optest.mjs', OP));
/** @type {typeof import('../skills/operadic-testing/scripts/lib.mjs')} */
const { checkPlan, economics, locate, obligations, shapeErrors, verdictsFrom } = await import(lib);
/** @typedef {import('../skills/operadic-testing/scripts/lib.mjs').Plan} Plan */

/** @param {string} f @returns {any} */
const load = (f) => JSON.parse(readFileSync(new URL(f, OP), 'utf8'));
const orders = () => load('examples/backend/plan.json');
const signup = () => load('examples/signup-plan.json');
/** @param {any} plan @returns {Plan} */
const p = (plan) => ({ system: 's', root: plan });
/** @param {Plan} plan @param {Record<string, 'pass'|'fail'|'skip'>} r */
const where = (plan, r) => locate(plan, verdictsFrom(plan, r)).map((s) => `${s.kind} ${s.at}`);

test('the shipped plans are clean', () => { for (const x of [orders(), signup()]) { assert.deepEqual(shapeErrors(x), []); assert.deepEqual(checkPlan(x), []); } });

test('plan rules: each edit gives exactly this level and message', () => {
  /** @type {[() => any, (p: any) => void, RegExp][]} */
  const rows = [
    [orders, (x) => { x.root.children.payments.in.amount.type = 'money.units'; }, /^error .*meaning differs: money\.cents goes into money\.units$/],
    [orders, (x) => { x.root.children.checkout.in.held.accepts = ['reserved']; }, /^error .*can produce refused; receiver/],
    [orders, (x) => { delete x.root.children.checkout.in.held.accepts; }, /^gap .* > checkout\.held what the receiver accepts is not written down$/],
    [orders, (x) => { delete x.root.children.inventory.out.held.sends; }, /^gap .* > checkout\.held what the sender can send is not written down$/],
    [orders, (x) => { x.root.children.inventory.out.held.sends = []; }, /^error .*"sends" is empty$/],
    [orders, (x) => { x.root.children.payments.in.extra = { type: 'x.y', accepts: ['a'] }; }, /^error .*input payments\.extra is fed by nothing$/],
    [orders, (x) => { x.root.children.payments.out = { receipt: { type: 'x.y', sends: ['a'] } }; }, /^note .*output payments\.receipt goes nowhere$/],
    [orders, (x) => { x.root.out.more = { type: 'x.y', accepts: ['a'] }; }, /^error .*promised output \.more is produced by nothing$/],
    [orders, (x) => { x.root.in.more = { type: 'x.y', sends: ['a'] }; }, /^error .*input \.more reaches nothing inside$/],
    [orders, (x) => { x.root.wires.push({ from: 'checkout.amount', to: 'payments.amount', check: 'again' }); }, /^error .*already fed by another wire/],
    [orders, (x) => { x.root.wires.push({ from: 'prices.total', to: '.outcome2' }); }, /^error .*no part called "prices"$/],
    [orders, (x) => { x.root.wires.push({ from: 'pricing.total', to: 'payments.nope', check: 'n' }); }, /^error .*"payments" has no input "nope"$/],
    [orders, (x) => { x.root.wires.push({ from: 'payments.amount', to: 'checkout.total', check: 'n' }); }, /^error .*"payments" has no output "amount"$/],
    [orders, (x) => { x.root.wires.push({ from: '.outcome', to: 'checkout.total', check: 'n' }); }, /^error .*this box has no input "outcome"$/],
    [orders, (x) => { x.root.wires.push({ from: 'nodot', to: 'checkout.total', check: 'n' }); }, /^error .*should look like/],
    [orders, (x) => { x.root.standIns[0].for = 'constructor'; }, /^error .*not a part here/],
    [orders, (x) => { x.root.standIns.push({ ...x.root.standIns[0], check: 'other' }); }, /^error .*appears twice/],
    [orders, (x) => { x.root.children.pricing.wires = [{ from: '.line', to: '.total' }]; }, /^error .*has wires but no parts$/],
    [orders, (x) => { delete x.root.wires[1].check; }, /^gap .*no check named for this seam$/],
    [orders, (x) => { x.root.wires[1].check = ' '; }, /^gap .*no check named for this seam$/],
    [orders, (x) => { x.root.wires[1].check = x.root.wires[2].check; }, /^gap .*one check cannot tell two places apart$/],
    [orders, (x) => { delete x.root.doesNotCompose; }, /^gap .*doesNotCompose is missing/],
    [orders, (x) => { delete x.root.doesNotCompose[0].accepted; }, /^gap .*no check named for this only-whole$/],
    [orders, (x) => { x.root.children.island = { check: 'i' }; }, /^gap .*island is connected to nothing/],
    [orders, (x) => { x.root.children.payments.in.amount.type = x.root.children.checkout.out.amount.type = 'number'; }, /^gap .*says the shape, not the meaning$/],
    // Across a boundary: the one check that needs composition and not only wires.
    [signup, (x) => { x.root.children.users.in.request.sends = ['valid', 'bad-email']; }, /^error signup\/users input request: takes same-again from outside and never passes it/],
    [signup, (x) => { x.root.children.users.out.reply.accepts.push('teapot'); }, /^error signup\/users output reply: the parts inside can produce teapot/],
    [signup, (x) => { delete x.root.children.users.out.event.accepts; }, /^gap signup\/users output event: a box with parts needs both/],
  ];
  for (const [base, edit, expected] of rows) {
    const plan = base(); edit(plan);
    const lines = checkPlan(plan).map((f) => `${f.level} ${f.at} ${f.message}`);
    assert.ok(lines.some((l) => expected.test(l)), `${expected}\n  got:\n  ${lines.join('\n  ')}`);
  }
});

test('optional and merge ports lift exactly their own rule', () => {
  const x = orders();
  x.root.children.payments.in.extra = { type: 'x.y', accepts: ['a'], optional: true };
  x.root.children.payments.in.amount.merge = true;
  x.root.children.pricing.out.audit = { type: 'money.cents', sends: ['zero'] };
  x.root.wires.push({ from: 'pricing.audit', to: 'payments.amount', check: 'second feed' });
  assert.deepEqual(checkPlan(x), []);
});

test('not a plan: refused with a path', () => {
  for (const bad of [null, [], {}, { system: 'a/b', root: {} }, p([]), p({ children: { a: null } }), p({ children: [] }), p({ children: { 'a/b': {} } }), p({ children: { 'a.b': {} } }), p({ wires: {} }), p({ check: 5 }), p({ check: null }),
    p({ standins: [] }), p({ wires: [{ from: 'a.b' }] }), p({ in: { x: { accepts: ['a'] } } }), p({ in: { x: { type: 't.u', accepts: 'never refused' } } }), p({ in: { x: { type: 't.u', optional: 'yes' } } }), p({ doesNotCompose: ['latency'] })]) assert.notEqual(shapeErrors(bad).length, 0, JSON.stringify(bad));
  assert.match(shapeErrors(p({ children: { a: { Wires: [] } } })).join(), /plan\.root\.children\.a: "Wires" is not a field here/);
});

const W = { check: 'W', doesNotCompose: [] };
test('verdicts: one fail fails, all must pass, skipped or missing is never a pass', () => {
  const plan = p({ check: ['a', 'b'] });
  const v = (/** @type {any} */ r) => verdictsFrom(plan, r)['box:s'];
  assert.deepEqual([v({ a: 'pass', b: 'pass' }), v({ a: 'pass', b: 'fail' }), v({ a: 'skip', b: 'fail' }), v({ a: 'pass', b: 'skip' }), v({ a: 'pass' }), v({})], ['pass', 'fail', 'fail', 'none', 'none', 'none']);
  assert.equal(verdictsFrom(p({}), {})['box:s'], 'none');
});

test('locate: part, seam, only-whole, stand-in, undrawn, masked, unknown', () => {
  const port = { type: 't.u', sends: ['x'], accepts: ['x'] };
  const plan = p({
    check: 'W', doesNotCompose: [{ what: 'atomic', check: 'O' }], wires: [{ from: 'a.o', to: 'b.i', check: 'S' }], standIns: [{ for: 'b', name: 'fake', check: 'F' }],
    children: { a: { out: { o: port }, check: 'A', standIns: [{ for: 'external:mail', name: 'smtp', check: 'M' }] }, b: { ...W, check: 'B', in: { i: port }, children: { c: { in: { i: port }, check: 'C' } }, wires: [{ from: '.i', to: 'c.i' }] } },
  });
  assert.deepEqual(checkPlan(plan), []);
  /** @type {Record<string, 'pass'|'fail'|'skip'>} */ const ok = { W: 'pass', O: 'pass', S: 'pass', F: 'pass', A: 'pass', M: 'pass', B: 'pass', C: 'pass' };
  const w = (/** @type {any} */ r) => where(plan, { ...ok, ...r });
  assert.deepEqual(w({}), []);
  assert.deepEqual(w({ A: 'fail', W: 'fail' }), ['box box:s/a']);
  assert.deepEqual(w({ C: 'fail', B: 'fail', W: 'fail' }), ['box box:s/b/c']);
  assert.deepEqual(w({ S: 'fail', W: 'fail' }), ['seam seam:s:a.o>b.i']);
  assert.deepEqual(w({ O: 'fail', W: 'fail' }), ['only-whole only-whole:s:atomic']);
  assert.deepEqual(w({ W: 'fail' }), ['undrawn whole:s']);
  assert.deepEqual(w({ B: 'fail', W: 'fail' }), ['undrawn whole:s/b']);
  assert.deepEqual(w({ B: 'fail', A: 'fail', W: 'fail' }), ['box box:s/a', 'undrawn whole:s/b']);
  // A drifting fake is reported, explains nothing, and hides nothing: not at the top, not from deep inside a leaf.
  assert.deepEqual(w({ F: 'fail' }), ['stand-in stand-in:s:fake~b']);
  assert.deepEqual(w({ M: 'fail' }), ['stand-in stand-in:s/a:smtp~external:mail']);
  assert.deepEqual(w({ F: 'fail', W: 'fail' }), ['stand-in stand-in:s:fake~b', 'undrawn whole:s']);
  assert.deepEqual(w({ C: 'fail', B: 'fail' }), ['box box:s/b/c', 'masked whole:s']);
  assert.deepEqual(w({ A: 'fail', W: 'skip' }), ['box box:s/a']);
  // Anything unrun below a red whole makes it unknown, whichever kind it is, even under a green inner whole.
  for (const k of ['A', 'S', 'F', 'M', 'O', 'B', 'C']) assert.deepEqual(w({ W: 'fail', [k]: 'skip' }), ['unknown whole:s'], k);
});

test('locate names two unrelated undrawn faults', () => {
  const plan = p({ ...W, children: { a: { ...W, check: 'A', children: { x: { check: 'X' } } }, b: { ...W, check: 'B', children: { y: { check: 'Y' } } } } });
  assert.deepEqual(where(plan, { W: 'fail', A: 'fail', B: 'fail', X: 'pass', Y: 'pass' }), ['undrawn whole:s/a', 'undrawn whole:s/b']);
});

test('one planted fault in each place of the signup plan is found there', () => {
  const plan = signup();
  const obs = obligations(plan);
  assert.equal(new Set(obs.map((o) => o.id)).size, obs.length);
  for (const hit of obs) {
    const inside = (/** @type {string} */ whole) => hit.at === whole || hit.at.startsWith(`${whole}/`);
    /** @type {Record<string, 'pass'|'fail'>} */ const r = {};
    for (const o of obs) for (const c of o.checks) r[c] = o.id === hit.id || (o.kind === 'whole' && hit.kind !== 'stand-in' && inside(o.at)) ? 'fail' : 'pass';
    assert.deepEqual(where(plan, r), [`${hit.kind === 'whole' ? 'undrawn' : hit.kind} ${hit.id}`]);
  }
});

test('case counts: parts multiply through the top; seams count their cases', () => {
  assert.deepEqual(economics(orders(), () => 5), { throughTheTop: 625, byParts: 37 });
  assert.equal(economics(orders(), (at) => (at.endsWith('pricing') ? 2 : 1)).throughTheTop, 2);
});

test('the command line: one exit code for each outcome', () => {
  const dir = mkdtempSync(join(tmpdir(), 'optest-'));
  let n = 0;
  /** @param {unknown} v */
  const file = (v) => { const f = join(dir, `${(n += 1)}.json`); writeFileSync(f, JSON.stringify(v)); return f; };
  /** @param {string[]} a */
  const run = (...a) => spawnSync(process.execPath, [cli, ...a], { encoding: 'utf8' });
  /** @param {(x: any) => void} e */
  const edited = (e) => { const x = orders(); e(x); return file(x); };
  const good = file(orders());
  const all = Object.fromEntries(obligations(orders()).flatMap((o) => o.checks.map((c) => [c, 'pass'])));
  const red = { ...all, 'seam: one amount means the same on both sides': 'fail' };
  const badType = edited((x) => { x.root.children.payments.in.amount.type = 'x.y'; });
  assert.deepEqual([run('check', good), run('check', badType), run('check', edited((x) => { delete x.root.doesNotCompose; })), run('check', file({})), run('check', join(dir, 'no')), run('check')].map((r) => r.status), [0, 1, 2, 3, 3, 3]);
  assert.deepEqual([all, red, {}, { ...all, stray: 'fail' }, { ...all, stray: 'pass' }, { ...all, stray: ['fail'] }, { ...all, stray: 'passed' }, null, []].map((r) => run('locate', good, file(r)).status), [0, 1, 2, 1, 0, 3, 3, 3, 3]);
  assert.equal(run('locate', badType, file(all)).status, 3);
  assert.equal(run('nonsense').status, 3);
  const plan = run('plan', good).stdout;
  assert.ok(plan.indexOf('box:') < plan.indexOf('seam:') && plan.indexOf('seam:') < plan.indexOf('whole:'));
  assert.equal(run('plan', good, '--cases', '0').status, 3);
});

test('the backend example locates every planted fault', () => {
  const r = spawnSync(process.execPath, [fileURLToPath(new URL('examples/backend/run.mjs', OP))], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
