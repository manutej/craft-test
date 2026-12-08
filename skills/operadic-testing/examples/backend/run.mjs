// @ts-check
// Plants each fault and runs two suites against it: what many teams have (units with mocks, plus one end-to-end test), and the plan.
// The point is *location*. The usual suite already detects most of these; it just cannot say where.
//   node run.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { locate, verdictsFrom } from '../../scripts/lib.mjs';
import { makeFakeInventory, makeFakePayments, makeParts } from './system.mjs';

/** @typedef {import('./system.mjs').Fault} Fault */
const plan = JSON.parse(readFileSync(new URL('./plan.json', import.meta.url), 'utf8'));
const discounted = { id: 'a', unitCents: 1005, qty: 1, pctOff: 10 }; // €10.05 less 10% is 904.5 cents; the customer pays 904
const plain = { id: 'a', unitCents: 1000, qty: 1, pctOff: 0 };

/** @param {Record<string, () => void>} checks @returns {Record<string, 'pass'|'fail'>} */
const run = (checks) => Object.fromEntries(Object.entries(checks).map(([name, f]) => { try { f(); return [name, 'pass']; } catch { return [name, 'fail']; } }));

/** A team that believes it receives whole units writes its own test that way, so this passes on both versions. @param {Fault} fault */
const paymentsOwnTest = (fault) => () => {
  const pay = makeParts(fault).makePayments();
  const five = fault === 'seam' ? 5 : 500;
  pay.charge('a', five);
  pay.charge('a', five); // a retry
  assert.equal(pay.charged(), 500);
};
/** @param {Fault} fault */
const pricingOwnTest = (fault) => () => { const { pricing } = makeParts(fault); assert.equal(pricing.total(1005, 1, 10), 904); assert.equal(pricing.total(999, 1, 0), 999); };
/** @param {Fault} fault */
const inventoryOwnTest = (fault) => () => { const i = makeParts(fault).makeInventory(); i.reserve('a', 3); i.reserve('a', 3); assert.equal(i.left(), 7); assert.equal(i.reserve('b', 8), 'refused'); };
/** @param {Fault} fault */
const checkoutOwnTest = (fault) => () => {
  const pay = makeFakePayments();
  const checkout = makeParts(fault).makeCheckout({ total: () => 904 }, makeFakeInventory(), pay);
  assert.equal(checkout.place(discounted), 'placed');
  assert.equal(checkout.place({ ...discounted, id: 'b', qty: 11 }), 'refused');
  assert.deepEqual(pay.calls, [904]);
};
/** @param {Fault} fault */
const real = (fault) => { const p = makeParts(fault); const pay = p.makePayments(); return { checkout: p.makeCheckout(p.pricing, p.makeInventory(), pay), pay }; };
/** @param {Fault} fault */
const advertisedPrice = (fault) => () => { const { checkout, pay } = real(fault); assert.equal(checkout.place(discounted), 'placed'); assert.equal(pay.charged(), 904); };

/** @param {Fault} fault */
const usual = (fault) => ({
  units: run({ pricing: pricingOwnTest(fault), inventory: inventoryOwnTest(fault), payments: paymentsOwnTest(fault), checkout: checkoutOwnTest(fault) }),
  e2e: run({ e2e: advertisedPrice(fault) }),
});

/** The obligations in plan.json. Seam checks use the two real sides and stand-ins for everything else. @param {Fault} fault */
const byPlan = (fault) => run({
  "box: pricing rounds in the customer's favour": pricingOwnTest(fault),
  'box: inventory holds stock and ignores a retry': inventoryOwnTest(fault),
  'box: payments charges once per order': paymentsOwnTest(fault),
  'box: checkout charges what pricing said, and nothing when refused': checkoutOwnTest(fault),
  'seam: pricing prices every kind of line': () => { for (const [qty, off] of [[1, 0], [1, 10], [0, 0], [11, 0]]) { const t = makeParts(fault).pricing.total(1000, qty, off); assert.ok(Number.isInteger(t) && t >= 0); } },
  "seam: pricing's total reaches the charge unchanged": () => { const p = makeParts(fault); const pay = makeFakePayments(); p.makeCheckout(p.pricing, makeFakeInventory(), pay).place(plain); assert.deepEqual(pay.calls, [p.pricing.total(1000, 1, 0)]); },
  'seam: inventory answers every kind of request': () => { for (const qty of [1, 0, 11]) assert.match(makeParts(fault).makeInventory().reserve('a', qty), /^(reserved|refused)$/); },
  'seam: reserved is charged, refused is not': () => {
    const p = makeParts(fault);
    const pay = makeFakePayments();
    const checkout = p.makeCheckout({ total: () => 1000 }, p.makeInventory(), pay);
    assert.equal(checkout.place(plain), 'placed');
    assert.equal(pay.calls.length, 1);
    assert.equal(checkout.place({ ...plain, id: 'b', qty: 11 }), 'refused');
    assert.equal(pay.calls.length, 1);
  },
  // Real checkout into real payments. The expected figure comes from the price list, not from either side.
  'seam: one amount means the same on both sides': () => { const p = makeParts(fault); const pay = p.makePayments(); p.makeCheckout({ total: () => 1000 }, makeFakeInventory(), pay).place(plain); assert.equal(pay.charged(), 1000); },
  'stand-in: fake and real inventory agree': () => { for (const qty of [1, 3, 0, 11, -1]) { const [f, r] = [makeFakeInventory(), makeParts(fault).makeInventory()].map((i) => [i.reserve('a', qty), i.reserve('a', qty), i.left()]); assert.deepEqual(f, r, `quantity ${qty}`); } },
  'whole: a discounted order charges the advertised price': advertisedPrice(fault),
  'whole: a retried order charges once': () => { const { checkout, pay } = real(fault); checkout.place(plain); checkout.place(plain); assert.equal(pay.charged(), 1000); },
});

/** Where each fault really is. @type {Record<Fault, string[]>} */
const truth = {
  none: [], box: ['box:orders/pricing'], glue: ['box:orders/checkout'], seam: ['seam:orders:checkout.amount>payments.amount'], undrawn: ['whole:orders'], 'stand-in': ['stand-in:orders:fakeInventory~inventory'],
};
let wrong = 0;
console.log('fault      units  one e2e  the plan points at');
for (const fault of /** @type {Fault[]} */ (Object.keys(truth))) {
  const u = usual(fault);
  const found = locate(plan, verdictsFrom(plan, byPlan(fault))).map((s) => s.at);
  // A fault in checkout also shows in the two seams that run through checkout; the part itself is listed first.
  if (found[0] !== truth[fault][0] || (truth[fault].length === 0 && found.length > 0)) wrong += 1;
  const mark = (/** @type {Record<string, string>} */ r) => (Object.values(r).includes('fail') ? 'RED  ' : 'green');
  console.log(`${fault.padEnd(10)} ${mark(u.units)}  ${mark(u.e2e)}    ${found[0] ?? 'nothing'}${found.length > 1 ? `  (and ${found.length - 1} seams through it)` : ''}`);
}
console.log(wrong ? `\n${wrong} located wrongly` : '\nEvery planted fault located; nothing reported on the correct system.');
process.exit(wrong ? 1 : 0);
