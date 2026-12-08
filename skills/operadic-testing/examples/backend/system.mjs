// @ts-check
// A small order service with switchable faults.
//
//   none       correct
//   box        pricing rounds a discount the wrong way
//   glue       checkout adds a cent on the way to payments
//   seam       payments reads the amount as whole currency units; it is cents
//   undrawn    inventory and payments, which never talk to each other, share one "seen" set
//   stand-in   the real inventory refuses quantity 0; the fake everyone tests with accepts it

/** @typedef {'none'|'box'|'glue'|'seam'|'undrawn'|'stand-in'} Fault */
/** @typedef {{ total: (unitCents: number, qty: number, pctOff: number) => number }} Pricing */
/** @typedef {{ reserve: (orderId: string, qty: number) => 'reserved'|'refused', left: () => number }} Inventory */
/** @typedef {{ charge: (orderId: string, amount: number) => void, charged: () => number }} Payments */

/** @param {Fault} fault */
export function makeParts(fault) {
  /** @type {Set<string>} */ const shared = new Set();
  /** @returns {Set<string>} */
  const memory = () => (fault === 'undrawn' ? shared : new Set());

  /** Total in cents; discounts round down, in the customer's favour. @type {Pricing} */
  const pricing = { total: (unitCents, qty, pctOff) => Math[fault === 'box' ? 'ceil' : 'floor']((unitCents * qty * (100 - pctOff)) / 100) };

  /** @returns {Inventory} */
  const makeInventory = () => {
    const seen = memory();
    let stock = 10;
    return {
      reserve(orderId, qty) {
        if (seen.has(orderId)) return 'reserved'; // a retry must not reserve twice
        if (qty < 0 || qty > stock || (qty === 0 && fault === 'stand-in')) return 'refused';
        seen.add(orderId);
        stock -= qty;
        return 'reserved';
      },
      left: () => stock,
    };
  };

  /** Expects cents. @returns {Payments} */
  const makePayments = () => {
    const seen = memory();
    let total = 0;
    return {
      charge(orderId, amount) {
        if (seen.has(orderId)) return; // a retry must not charge twice
        seen.add(orderId);
        total += fault === 'seam' ? amount * 100 : amount;
      },
      charged: () => total,
    };
  };

  /** The part that joins the others. Glue code is a part too: draw it. @param {Pricing} p @param {Inventory} inventory @param {Payments} payments */
  const makeCheckout = (p, inventory, payments) => ({
    /** @param {{ id: string, unitCents: number, qty: number, pctOff: number }} o @returns {'placed'|'refused'} */
    place(o) {
      const total = p.total(o.unitCents, o.qty, o.pctOff);
      if (inventory.reserve(o.id, o.qty) === 'refused') return 'refused';
      payments.charge(o.id, fault === 'glue' ? total + 1 : total);
      return 'placed';
    },
  });

  return { pricing, makeInventory, makePayments, makeCheckout };
}

/** The stand-in most tests use. It keeps the rules its author knew about. @returns {Inventory} */
export function makeFakeInventory() {
  /** @type {Map<string, number>} */ const held = new Map();
  const left = () => 10 - [...held.values()].reduce((a, b) => a + b, 0);
  return {
    reserve(orderId, qty) {
      if (held.has(orderId)) return 'reserved';
      if (qty < 0 || qty > left()) return 'refused';
      held.set(orderId, qty);
      return 'reserved';
    },
    left,
  };
}

/** @returns {Payments & { calls: number[] }} */
export function makeFakePayments() {
  /** @type {number[]} */ const calls = [];
  return { calls, charge: (_orderId, amount) => void calls.push(amount), charged: () => calls.reduce((a, b) => a + b, 0) };
}
