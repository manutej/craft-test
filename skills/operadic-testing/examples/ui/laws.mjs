// @ts-check
// Relations between a component alone and the same component in company. Copy what you need into your own suite.
// They compare two runs, so there is no baseline image to approve. They do not see colour, font or spacing.
// Nothing here imports Playwright; pass in your own browser.

/**
 * The little of Playwright these helpers use.
 * @typedef {{ evaluate: (fn: any, arg?: any) => Promise<any> }} Locator
 * @typedef {{ setContent: (html: string) => Promise<void>, locator: (css: string) => Locator }} Page
 * @typedef {{ newPage: () => Promise<Page>, close: () => Promise<void> }} Context
 * @typedef {{ newContext: () => Promise<Context> }} Browser
 * @typedef {(page: Page) => Promise<void>} Open  brings the part on screen: a story, a route, or setContent
 * @typedef {{ text: string, visible: boolean, shown: number, blocked: string[], width: number, height: number, controls: string[], pinnedAt: string }} Seen
 */

/** What a user could perceive or do, not how it is built. @param {Locator} target @returns {Promise<Seen>} */
export const observe = (target) => target.evaluate((/** @type {HTMLElement} */ el) => {
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
  const r = el.getBoundingClientRect();
  const visible = r.width > 0 && r.height > 0 && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  // The share of the part that no ancestor clips.
  let box = { l: r.left, t: r.top, r: r.right, b: r.bottom };
  for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
    if (getComputedStyle(p).overflow === 'visible' || p === document.body) continue;
    const q = p.getBoundingClientRect();
    box = { l: Math.max(box.l, q.left), t: Math.max(box.t, q.top), r: Math.min(box.r, q.right), b: Math.min(box.b, q.bottom) };
  }
  const area = r.width * r.height;
  const shown = area ? Math.round((100 * Math.max(0, box.r - box.l) * Math.max(0, box.b - box.t)) / area) : 0;
  /** @type {any[]} */ const controls = [el, ...el.querySelectorAll('*')].filter((x) => x.matches('a[href],button,input,select,textarea,[role=button],[tabindex]'));
  const label = (/** @type {any} */ x) => `${x.tagName.toLowerCase()} "${(x.getAttribute('aria-label') ?? x.labels?.[0]?.innerText ?? x.innerText ?? '').trim()}"`;
  // Would a click in the middle of each control (or of the part, if it has none) land there?
  const blocked = !visible ? [] : (controls.length ? controls : [el]).filter((x) => {
    const c = x.getBoundingClientRect();
    if (!c.width || !c.height) return false;
    const hit = document.elementFromPoint(c.left + c.width / 2, c.top + c.height / 2);
    return !hit || !(x === hit || x.contains(hit));
  }).map(label);
  const pinned = ['fixed', 'sticky'].includes(getComputedStyle(el).position);
  return {
    text: el.innerText.trim(), visible, shown, blocked, width: Math.round(r.width), height: Math.round(r.height),
    controls: controls.map((/** @type {any} */ x) => `${label(x)} ${x.matches('input[type=checkbox],input[type=radio]') ? x.checked : x.matches('input,select,textarea') ? `"${x.value}"` : ''}${x.disabled ? ' disabled' : ''}`.trim()),
    pinnedAt: pinned ? `${Math.round(r.left)},${Math.round(r.top)}` : '',
  };
});

/** @param {Seen} a @param {Seen} b @param {number} [px] size tolerance @returns {string[]} what differs */
export function differences(a, b, px = 1) {
  /** @type {string[]} */ const out = [];
  if (a.visible !== b.visible) return [`visible: ${a.visible} became ${b.visible}`];
  if (a.text !== b.text) out.push(`text: "${a.text}" became "${b.text}"`);
  if (a.controls.join('|') !== b.controls.join('|')) out.push(`controls: ${a.controls.join(', ') || 'none'} became ${b.controls.join(', ') || 'none'}`);
  for (const x of b.blocked) if (!a.blocked.includes(x)) out.push(`something else takes the click on ${x}`);
  if (b.shown < a.shown - 1) out.push(`cut off: ${a.shown}% shown became ${b.shown}%`);
  if (Math.abs(a.width - b.width) > px || Math.abs(a.height - b.height) > px) out.push(`size: ${a.width}x${a.height} became ${b.width}x${b.height}`);
  if (a.pinnedAt !== b.pinnedAt) out.push(`pinned position: ${a.pinnedAt} became ${b.pinnedAt}`);
  return out;
}

/** A fresh context for each run, so the first cannot leak into the second. @template T @param {Browser} browser @param {Open} open @param {(page: Page) => Promise<T>} look */
async function fresh(browser, open, look) {
  const context = await browser.newContext();
  try { const page = await context.newPage(); await open(page); return await look(page); } finally { await context.close(); }
}

/**
 * SAME IN PLACE (substitution), and WRAPPER IS INERT (identity) when `second` only adds a wrapper.
 * Give the part the same width both times, or a size difference is only layout doing its job.
 * @param {Browser} browser @param {Open} first @param {Open} second @param {string} css matches exactly one element
 */
export async function sameInPlace(browser, first, second, css) {
  const look = (/** @type {Page} */ p) => observe(p.locator(css));
  return differences(await fresh(browser, first, look), await fresh(browser, second, look));
}

/**
 * COPIES ARE INDEPENDENT: acting on the second copy leaves the first alone.
 * @param {Browser} browser @param {Open} open a page with both copies @param {(page: any) => Promise<void>} act acts on the second copy, then waits until it settles
 * @param {string} first css of the first copy @param {string} second css of the second
 */
export const copiesAreIndependent = (browser, open, act, first, second) => fresh(browser, open, async (page) => {
  const state = async (/** @type {string} */ css) => { const s = await observe(page.locator(css)); return `${s.text} | ${s.controls.join(', ')}`; };
  const before = [await state(first), await state(second)];
  await act(page);
  const after = [await state(first), await state(second)];
  /** @type {string[]} */ const out = [];
  if (before[0] !== after[0]) out.push(`acting on the second copy changed the first: ${before[0]} became ${after[0]}`);
  if (before[1] === after[1]) out.push('acting on the second copy did not change it');
  return out;
});

/**
 * ORDER ONLY MOVES: after reordering, each item keeps its own content. Leave out what should change with position, such as numbering.
 * @param {Browser} browser @param {Open} open @param {(page: any) => Promise<void>} reorder @param {(page: any) => Promise<Record<string, string>>} read content by item key
 */
export const orderOnlyMoves = (browser, open, reorder, read) => fresh(browser, open, async (page) => {
  const a = await read(page);
  await reorder(page);
  const b = await read(page);
  return Object.keys(a).filter((k) => a[k] !== b[k]).map((k) => `${k}: "${a[k]}" became "${b[k]}"`);
});
