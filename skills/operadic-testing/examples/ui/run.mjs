// @ts-check
// UI faults that one isolated render of a component does not show. Each relation must hold on the correct page and fail on the faulty one.
//   npm i -D playwright && npx playwright install chromium && node run.mjs
// @ts-ignore: Playwright is the reader's own dependency
import { chromium } from 'playwright';
import { copiesAreIndependent, orderOnlyMoves, sameInPlace } from './laws.mjs';

/** @param {string} html @returns {import('./laws.mjs').Open} */
const show = (html) => (page) => page.setContent(html);
const price = '<div class="price" style="width:160px"><span class="label">Total</span> <span class="amount">$9.04</span></div>';
const pay = '<button id="pay" style="position:fixed;top:40px;left:40px;width:120px;height:40px">Pay</button>';
const card = '<div class="card" style="width:200px;height:100px">Order <button>Cancel</button></div>';
/** @param {string} id */
const option = (id) => `<p><input type="checkbox" id="${id}"><label for="${id}">Gift wrap</label></p>`;
/** Two text boxes that share one variable, or do not. @param {boolean} shared */
const notes = (shared) => `<p><input aria-label="note"></p><p><input aria-label="note"></p><script>${shared ? "document.querySelectorAll('input').forEach(i=>i.oninput=()=>document.querySelectorAll('input').forEach(j=>j.value=i.value))" : ''}</script>`;
/** A sortable list. Reused by position, the text boxes stay where they are while the names move. @param {'item'|'position'} key */
const list = (key) => `<ul><li data-k="tea"><b>tea</b><input value="for Ana"></li><li data-k="mug"><b>mug</b><input value="for Ben"></li></ul>
<script>window.reverse=()=>{const ul=document.querySelector('ul');${key === 'item' ? 'ul.append(ul.firstElementChild)' : "const[a,b]=ul.children;[a.dataset.k,b.dataset.k]=[b.dataset.k,a.dataset.k];const x=a.querySelector('b'),y=b.querySelector('b');[x.textContent,y.textContent]=[y.textContent,x.textContent]"}}</script>`;
const readList = (/** @type {any} */ p) => p.evaluate(() => Object.fromEntries([...document.querySelectorAll('li')].map((li) => [li.dataset.k, /** @type {HTMLInputElement} */ (li.querySelector('input')).value])));
const reverse = (/** @type {any} */ p) => p.evaluate('reverse()');

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
/** @type {[string, () => Promise<string[]>, () => Promise<string[]>][]} */
const cases = [
  ['same in place: page style hides a label', () => sameInPlace(browser, show(price), show(`<style>.cart > .label{color:gray}</style><main class="cart">${price}</main>`), '.price'), () => sameInPlace(browser, show(price), show(`<style>.cart .label{display:none}</style><main class="cart">${price}</main>`), '.price')],
  ['same in place: page style hides the whole part', () => sameInPlace(browser, show(price), show(`<main>${price}</main>`), '.price'), () => sameInPlace(browser, show(price), show(`<style>.price{display:none}</style>${price}`), '.price')],
  ['same in place: an invisible layer takes the click', () => sameInPlace(browser, show(card), show(`${card}<div style="position:fixed;inset:0;pointer-events:none"></div>`), '.card'), () => sameInPlace(browser, show(card), show(`${card}<div style="position:fixed;inset:0"></div>`), '.card')],
  ['wrapper is inert: transform moves a fixed button', () => sameInPlace(browser, show(pay), show(`<div style="margin:200px">${pay}</div>`), '#pay'), () => sameInPlace(browser, show(pay), show(`<div style="margin:200px;transform:translateZ(0)">${pay}</div>`), '#pay')],
  ['wrapper is inert: overflow cuts the part off', () => sameInPlace(browser, show(card), show(`<div style="overflow:hidden">${card}</div>`), '.card'), () => sameInPlace(browser, show(card), show(`<div style="overflow:hidden;height:60px">${card}</div>`), '.card')],
  ['copies independent: two copies share an id', () => copiesAreIndependent(browser, show(option('a') + option('b')), (p) => p.locator('label').nth(1).click(), 'p:nth-of-type(1)', 'p:nth-of-type(2)'), () => copiesAreIndependent(browser, show(option('gift') + option('gift')), (p) => p.locator('label').nth(1).click(), 'p:nth-of-type(1)', 'p:nth-of-type(2)')],
  ['copies independent: two inputs share state', () => copiesAreIndependent(browser, show(notes(false)), (p) => p.locator('input').nth(1).fill('hi'), 'p:nth-of-type(1)', 'p:nth-of-type(2)'), () => copiesAreIndependent(browser, show(notes(true)), (p) => p.locator('input').nth(1).fill('hi'), 'p:nth-of-type(1)', 'p:nth-of-type(2)')],
  ['order only moves: text stays by position', () => orderOnlyMoves(browser, show(list('item')), reverse, readList), () => orderOnlyMoves(browser, show(list('position')), reverse, readList)],
];

let wrong = 0;
for (const [name, good, bad] of cases) {
  const [g, b] = [await good(), await bad()];
  if (g.length || !b.length) wrong += 1;
  console.log(`${name}\n  correct page: ${g.join('; ') || 'holds'}\n  faulty page:  ${b.join('; ') || 'NOT CAUGHT'}`);
}
await browser.close();
console.log(wrong ? `\n${wrong} of ${cases.length} misjudged` : `\n${cases.length} faults caught, ${cases.length} correct pages left alone`);
process.exit(wrong ? 1 : 0);
