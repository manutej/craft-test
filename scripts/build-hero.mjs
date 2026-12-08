// @ts-check
// Draws .github/assets/hero.svg, the README banner, from the map.  node scripts/build-hero.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { domain, gaps } from './atlas.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const d = domain(JSON.parse(readFileSync(join(ROOT, 'research/domain.json'), 'utf8')));
const g = gaps(d, ['unit', 'mocked', 'journeys']);
const RED = ['', '#5C2B2B', '#97403F', '#E76A66'];
const cells = Object.keys(d.places).flatMap((place, row) =>
  d.failures.filter((/** @type {any} */ f) => f.at === place).sort((/** @type {any} */ a, /** @type {any} */ b) => b.harm - a.harm).map((/** @type {any} */ f, /** @type {number} */ col) => {
    const look = g.seen.includes(f) ? 'fill="#43C9BC"' : g.luck.includes(f) ? 'fill="#2E281A" stroke="#E2B65A" stroke-width="1.5"' : `fill="${RED[f.harm]}"`;
    return `<rect class="c" style="animation-delay:${(0.3 + (row + col) * 0.05).toFixed(2)}s" x="${792 + col * 46}" y="${42 + row * 32}" width="40" height="26" rx="3" ${look}/>`;
  }));
/** @param {number} x @param {string} color @param {number} n @param {string} label */
const tally = (x, color, n, label) => `<text x="${x}" y="306" font-size="44" font-weight="800" fill="${color}">${n}</text><text x="${x}" y="334" font-size="18" fill="#A9A399">${label}</text>`;

writeFileSync(join(ROOT, '.github/assets/hero.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 400" width="1280" height="400" role="img" aria-label="craft-test. All green. What got past you?">
<style>text{font-family:'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif}.c{animation:a .5s ease both}@keyframes a{from{opacity:0}}@media(prefers-reduced-motion:reduce){.c{animation:none}}</style>
<rect x="1" y="1" width="1278" height="398" rx="18" fill="#0C0B0A" stroke="#2B2823" stroke-width="2"/>
<text x="64" y="84" font-size="26" font-weight="700" fill="#E2B65A">craft-test</text>
<text x="60" y="158" font-size="66" font-weight="800" letter-spacing="-2" fill="#F4EFE7">All green.</text>
<text x="60" y="228" font-size="66" font-weight="800" letter-spacing="-2" fill="#F4EFE7">What got past you?</text>
${tally(64, '#E76A66', g.open.length, 'get past unit, mocks, E2E')}${tally(330, '#E2B65A', g.luck.length, 'found with luck')}${tally(510, '#43C9BC', g.seen.length, 'seen')}
${cells.join('\n')}
</svg>
`);
