// @ts-check
// The pure core of optest: no file access, no clock, no randomness. Types are checked with `tsc --checkJs --strict`.

/**
 * @typedef {{ type: string, sends?: string[], accepts?: string[], optional?: boolean, merge?: boolean }} Port
 *   `type` names meaning as well as shape: "money.cents", not "number".
 *   `sends`: every case that can come out here. `accepts`: every case that is handled here. A box with parts has both on each port.
 *   `optional`: may stay unconnected. `merge`: several wires may feed it.
 * @typedef {{ what: string, check?: string|string[], accepted?: string }} OnlyWhole
 * @typedef {{ in?: Record<string, Port>, out?: Record<string, Port>, children?: Record<string, Box>,
 *             wires?: Wire[], check?: string|string[], standIns?: StandIn[], doesNotCompose?: OnlyWhole[] }} Box
 * @typedef {{ from: string, to: string, check?: string|string[] }} Wire  "child.port", or ".port" for the enclosing box
 * @typedef {{ for: string, name: string, check?: string|string[] }} StandIn  `for`: a child, or "external:stripe"
 * @typedef {{ system: string, root: Box }} Plan
 * @typedef {'box'|'seam'|'whole'|'stand-in'|'only-whole'} Kind
 * @typedef {{ id: string, kind: Kind, at: string, checks: string[], cases: number }} Obligation
 * @typedef {{ level: 'error'|'gap'|'note', at: string, message: string }} Finding
 * @typedef {'pass'|'fail'|'none'} Verdict
 * @typedef {{ kind: 'box'|'seam'|'stand-in'|'only-whole'|'undrawn'|'masked'|'unknown', at: string, why: string }} Suspect
 */

/** @param {string|string[]|undefined} c @returns {string[]} */
const list = (c) => (c === undefined ? [] : Array.isArray(c) ? c : [c]).filter((s) => s.trim() !== '');
/** @param {Box} b */
const isLeaf = (b) => Object.keys(b.children ?? {}).length === 0;
/** A wire to the edge of its own box is covered by the checks on either side of that edge. @param {Wire} w */
const isBoundary = (w) => w.from.startsWith('.') || w.to.startsWith('.');
/** @param {string} at @param {Wire} w */
const seamId = (at, w) => `seam:${at}:${w.from}>${w.to}`;
/** @param {string} at @param {StandIn} s */
const standInId = (at, s) => `stand-in:${at}:${s.name}~${s.for}`;

const NAME = /^[A-Za-z0-9_ -]+$/;
/** @type {Record<string, Record<string, string>>} */
const SHAPE = {
  plan: { system: 'name', root: 'box' },
  box: { in: 'ports?', out: 'ports?', children: 'boxes?', wires: 'wire[]?', check: 'check?', standIns: 'standIn[]?', doesNotCompose: 'onlyWhole[]?' },
  port: { type: 'text', sends: 'text[]?', accepts: 'text[]?', optional: 'flag?', merge: 'flag?' },
  wire: { from: 'text', to: 'text', check: 'check?' },
  standIn: { for: 'text', name: 'text', check: 'check?' },
  onlyWhole: { what: 'text', check: 'check?', accepted: 'text?' },
};

/** Is this really a plan? Run before anything else. @param {unknown} value @returns {string[]} problems, with their path */
export function shapeErrors(value) {
  /** @type {string[]} */ const out = [];
  /** @param {unknown} v @returns {v is Record<string, unknown>} */
  const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
  /** @param {unknown} v @param {string} kind @param {string} at */
  const visit = (v, kind, at) => {
    if (kind.endsWith('[]')) { if (!Array.isArray(v)) out.push(`${at}: needs a list`); else v.forEach((x, i) => visit(x, kind.slice(0, -2), `${at}[${i}]`)); return; }
    if (kind === 'text') { if (typeof v !== 'string' || v.trim() === '') out.push(`${at}: needs some text`); return; }
    if (kind === 'name') { if (typeof v !== 'string' || !NAME.test(v)) out.push(`${at}: use letters, digits, space, - or _`); return; }
    if (kind === 'flag') { if (typeof v !== 'boolean') out.push(`${at}: needs true or false`); return; }
    if (kind === 'check') { for (const x of Array.isArray(v) ? v : [v]) if (typeof x !== 'string') out.push(`${at}: needs a check name or a list of them`); return; }
    if (!isObject(v)) { out.push(`${at}: needs an object`); return; }
    if (kind === 'ports' || kind === 'boxes') {
      for (const [k, x] of Object.entries(v)) { if (!NAME.test(k)) out.push(`${at}: "${k}" is not a usable name; use letters, digits, space, - or _`); visit(x, kind === 'ports' ? 'port' : 'box', `${at}.${k}`); }
      return;
    }
    const fields = SHAPE[kind];
    for (const k of Object.keys(v)) if (!Object.hasOwn(fields, k)) out.push(`${at}: "${k}" is not a field here (${Object.keys(fields).join(', ')})`);
    for (const [k, t] of Object.entries(fields)) if (v[k] !== undefined) visit(v[k], t.replace('?', ''), `${at}.${k}`); else if (!t.endsWith('?')) out.push(`${at}: "${k}" is missing`);
  };
  visit(value, 'plan', 'plan');
  return out;
}

/** Visit every box, parents before children. @param {Plan} plan @param {(box: Box, at: string) => void} visit */
export function walk(plan, visit) {
  /** @param {Box} box @param {string} at */
  const go = (box, at) => { visit(box, at); for (const [name, child] of Object.entries(box.children ?? {})) go(child, `${at}/${name}`); };
  go(plan.root, plan.system);
}

/** Everything that must be checked. @param {Plan} plan @returns {Obligation[]} */
export function obligations(plan) {
  /** @type {Obligation[]} */ const out = [];
  walk(plan, (box, at) => {
    const kind = isLeaf(box) ? 'box' : 'whole';
    out.push({ id: `${kind}:${at}`, kind, at, checks: list(box.check), cases: 1 });
    for (const w of box.wires ?? []) if (!isBoundary(w)) { const p = resolve(box, w.from, 'from'); out.push({ id: seamId(at, w), kind: 'seam', at, checks: list(w.check), cases: typeof p === 'string' ? 1 : Math.max(1, p.sends?.length ?? 1) }); }
    for (const s of box.standIns ?? []) out.push({ id: standInId(at, s), kind: 'stand-in', at, checks: list(s.check), cases: 1 });
    for (const o of box.doesNotCompose ?? []) if (!o.accepted) out.push({ id: `only-whole:${at}:${o.what}`, kind: 'only-whole', at, checks: list(o.check), cases: 1 });
  });
  return out;
}

/**
 * Resolve one end of a wire. Seen from inside a box, its own inputs are sources and its own outputs are sinks.
 * @param {Box} box @param {string} end @param {'from'|'to'} side @returns {Port|string} the port, or what is wrong
 */
function resolve(box, end, side) {
  const dot = end.indexOf('.');
  if (dot < 0) return `"${end}" should look like child.port or .port`;
  const child = end.slice(0, dot);
  const port = end.slice(dot + 1);
  /** @param {Record<string, Port>|undefined} ports */
  const pick = (ports) => (ports && Object.hasOwn(ports, port) ? ports[port] : undefined);
  if (child === '') return pick(side === 'from' ? box.in : box.out) ?? `this box has no ${side === 'from' ? 'input' : 'output'} "${port}"`;
  if (!box.children || !Object.hasOwn(box.children, child)) return `there is no part called "${child}"`;
  const c = box.children[child];
  return pick(side === 'from' ? c.out : c.in) ?? `"${child}" has no ${side === 'from' ? 'output' : 'input'} "${port}"`;
}

const BARE = /^(string|text|number|int|integer|float|json|any|object|data|blob|bytes|bool|boolean)$/i;

/** Find what is wrong or missing in the plan before any test runs. @param {Plan} plan @returns {Finding[]} */
export function checkPlan(plan) {
  /** @type {Finding[]} */ const found = [];
  /** @param {Finding['level']} level @param {string} at @param {string} message */
  const add = (level, at, message) => found.push({ level, at, message });

  walk(plan, (box, at) => {
    const leaf = isLeaf(box);
    const inner = !leaf && at !== plan.system;
    /** @type {Set<string>} */ const fed = new Set();
    /** @type {Set<string>} */ const used = new Set();
    for (const [side, ports] of /** @type {const} */ ([['input', box.in ?? {}], ['output', box.out ?? {}]])) for (const [n, p] of Object.entries(ports)) {
      if (BARE.test(p.type)) add('gap', at, `${side} ${n}: "${p.type}" says the shape, not the meaning`);
      for (const k of /** @type {const} */ (['sends', 'accepts'])) if (p[k]?.length === 0) add('error', at, `${side} ${n}: "${k}" is empty`);
      // Composition across a boundary: whatever the outside of this box takes on, the inside must deal with, and the other way round.
      if (inner && p.sends && p.accepts) {
        const lost = p.accepts.filter((c) => !p.sends?.includes(c));
        if (lost.length) add('error', at, side === 'input' ? `input ${n}: takes ${lost.join(', ')} from outside and never passes it to the parts inside` : `output ${n}: the parts inside can produce ${lost.join(', ')}, and this box does not say so outside`);
      } else if (inner) add('gap', at, `${side} ${n}: a box with parts needs both "accepts" and "sends" here, or nothing checks that inside and outside agree`);
    }
    if (leaf && box.wires?.length) add('error', at, 'has wires but no parts');
    if (!leaf) for (const w of box.wires ?? []) {
      const where = `${at}: ${w.from} > ${w.to}`;
      const a = resolve(box, w.from, 'from');
      const b = resolve(box, w.to, 'to');
      if (typeof a === 'string') add('error', where, a);
      if (typeof b === 'string') add('error', where, b);
      if (fed.has(w.to) && !(typeof b !== 'string' && b.merge)) add('error', where, `"${w.to}" is already fed by another wire; mark the port "merge": true if that is meant`);
      fed.add(w.to);
      used.add(w.from);
      if (typeof a === 'string' || typeof b === 'string') continue;
      if (a.type !== b.type) add('error', where, `meaning differs: ${a.type} goes into ${b.type}`);
      if (a.sends && b.accepts) {
        const missed = a.sends.filter((s) => !b.accepts?.includes(s));
        if (missed.length) add('error', where, `sender can produce ${missed.join(', ')}; receiver does not say what it does with it`);
      } else add('gap', where, `${[!a.sends && 'what the sender can send', !b.accepts && 'what the receiver accepts'].filter(Boolean).join(' and ')} is not written down`);
    }
    for (const [name, child] of Object.entries(box.children ?? {})) {
      for (const [p, port] of Object.entries(child.in ?? {})) if (!fed.has(`${name}.${p}`) && !port.optional) add('error', at, `input ${name}.${p} is fed by nothing`);
      for (const [p, port] of Object.entries(child.out ?? {})) if (!used.has(`${name}.${p}`) && !port.optional) add('note', at, `output ${name}.${p} goes nowhere`);
      if (![...fed, ...used].some((e) => e.startsWith(`${name}.`))) add('gap', at, `${name} is connected to nothing; then nothing here tests it together with the others`);
    }
    if (!leaf) {
      for (const [p, port] of Object.entries(box.out ?? {})) if (!fed.has(`.${p}`) && !port.optional) add('error', at, `promised output .${p} is produced by nothing`);
      for (const [p, port] of Object.entries(box.in ?? {})) if (!used.has(`.${p}`) && !port.optional) add('error', at, `input .${p} reaches nothing inside`);
      if (!box.doesNotCompose) add('gap', at, 'doesNotCompose is missing: list what only the whole can show (tail latency, atomicity, layout, focus), or write []');
    }
    for (const s of box.standIns ?? []) if (!s.for.startsWith('external:') && !Object.hasOwn(box.children ?? {}, s.for)) add('error', at, `stand-in ${s.name} replaces "${s.for}", which is not a part here; for something outside write "external:${s.for}"`);
  });

  /** @type {Map<string, string>} */ const owner = new Map();
  /** @type {Set<string>} */ const ids = new Set();
  for (const o of obligations(plan)) {
    if (ids.has(o.id)) add('error', o.id, 'appears twice; results for one would hide the other');
    ids.add(o.id);
    if (o.checks.length === 0) add('gap', o.id, `no check named for this ${o.kind}`);
    for (const c of o.checks) { const first = owner.get(c); if (first !== undefined && first !== o.id) add('gap', o.id, `"${c}" is also the check for ${first}; one check cannot tell two places apart`); owner.set(c, first ?? o.id); }
  }
  return found;
}

/**
 * Case counts if every combination went through the top, against parts, seams and wholes. An upper bound: it assumes the parts' inputs are
 * independent. The second number covers as much only where the seams carry everything the parts share.
 * @param {Plan} plan @param {(at: string) => number} casesFor
 */
export function economics(plan, casesFor) {
  let throughTheTop = 1;
  let byParts = 0;
  for (const o of obligations(plan)) { const n = o.kind === 'box' ? casesFor(o.at) : o.cases; if (o.kind === 'box') throughTheTop *= n; byParts += n; }
  return { throughTheTop, byParts };
}

/**
 * The smallest place the evidence points to. If a whole fails and everything drawn under it passes, the cause is something the plan does not
 * draw or the checks do not try. A red stand-in is reported but explains nothing about the real system, so it never silences another finding.
 * @param {Plan} plan @param {Record<string, Verdict>} verdicts keyed by obligation id @returns {Suspect[]}
 */
export function locate(plan, verdicts) {
  /** @param {string} id @returns {Verdict} */
  const v = (id) => (Object.hasOwn(verdicts, id) ? verdicts[id] : 'none');
  /** @type {Suspect[]} */ const out = [];

  /** @param {Box} box @param {string} at @returns {number} how many real suspects are in or under this box */
  const visit = (box, at) => {
    let real = 0;
    for (const [name, child] of Object.entries(box.children ?? {})) real += visit(child, `${at}/${name}`);
    if (isLeaf(box) && v(`box:${at}`) === 'fail') { real += 1; out.push({ kind: 'box', at: `box:${at}`, why: 'this part breaks its own promise' }); }
    for (const w of box.wires ?? []) if (v(seamId(at, w)) === 'fail') { real += 1; out.push({ kind: 'seam', at: seamId(at, w), why: 'the two sides disagree about what crosses here' }); }
    for (const o of box.doesNotCompose ?? []) { const id = `only-whole:${at}:${o.what}`; if (v(id) === 'fail') { real += 1; out.push({ kind: 'only-whole', at: id, why: 'a property of the group; no single part owns it' }); } }
    for (const s of box.standIns ?? []) if (v(standInId(at, s)) === 'fail') out.push({ kind: 'stand-in', at: standInId(at, s), why: 'the stand-in does not behave like the real thing, so checks that used it prove little' });
    if (isLeaf(box)) return real;
    const whole = v(`whole:${at}`);
    if (whole === 'fail' && real === 0) {
      const blind = unseen(box, at, v);
      real += 1;
      out.push(blind.length
        ? { kind: 'unknown', at: `whole:${at}`, why: `the whole fails and these were not checked: ${blind.join(', ')}` }
        : { kind: 'undrawn', at: `whole:${at}`, why: 'every drawn part and seam passes but the whole fails. Look for shared state, order, timing, config or glue code the plan does not draw; a case no check tries; or promises that do not add up' });
    } else if (whole === 'pass' && real > 0) out.push({ kind: 'masked', at: `whole:${at}`, why: 'something below fails but this whole still passes: its check does not reach the fault, or another part hides it' });
    return real;
  };
  visit(plan.root, plan.system);
  return out;
}

/** Obligations under a box with no verdict. @param {Box} box @param {string} at @param {(id: string) => Verdict} v @returns {string[]} */
function unseen(box, at, v) {
  return obligations({ system: at, root: box }).filter((o) => o.id !== `whole:${at}` && v(o.id) === 'none').map((o) => o.id);
}

/**
 * Fold test results into one verdict per obligation. Fails closed: a named check with no result is "none", not "pass".
 * @param {Plan} plan @param {Record<string, 'pass'|'fail'|'skip'>} results keyed by check name @returns {Record<string, Verdict>}
 */
export function verdictsFrom(plan, results) {
  return Object.fromEntries(obligations(plan).map((o) => {
    const rs = o.checks.map((c) => (Object.hasOwn(results, c) ? results[c] : 'skip'));
    return [o.id, rs.includes('fail') ? 'fail' : rs.length > 0 && rs.every((r) => r === 'pass') ? 'pass' : 'none'];
  }));
}
