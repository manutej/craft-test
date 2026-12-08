// @ts-check
// Builds docs/atlas/ (index.html and data.js) from the map and the pages. Open index.html in a browser; no server needed.
//   node scripts/build-atlas.mjs
import { copyFileSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
/** @param {string} p */
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
/** @param {string} p */
const slug = (p) => p.replace(/\.md$/, '').replace(/\/references\//, '-').replace(/\/SKILL$/, '').replace(/[^A-Za-z0-9]+/g, '-').toLowerCase();
/** @param {string} s */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** @type {{ path: string, deep: boolean }[]} */ const order = [{ path: 'RULES.md', deep: false }, { path: 'wiki/PROCESS.md', deep: false }, { path: 'wiki/MAP.md', deep: false }];
const skills = readdirSync(join(ROOT, 'skills')).sort((a, b) => Number(b === 'test-lead') - Number(a === 'test-lead') || a.localeCompare(b));
for (const s of skills) { order.push({ path: `skills/${s}/SKILL.md`, deep: false }); for (const r of readdirSync(join(ROOT, 'skills', s, 'references')).sort()) order.push({ path: `skills/${s}/references/${r}`, deep: true }); }
for (const l of readdirSync(join(ROOT, 'references/lang')).sort()) order.push({ path: `references/lang/${l}`, deep: false });
for (const w of readdirSync(join(ROOT, 'wiki')).sort()) if (!['MAP.md', 'PROCESS.md'].includes(w)) order.push({ path: `wiki/${w}`, deep: false });
order.push({ path: 'research/README.md', deep: false }, { path: 'research/FINDINGS.md', deep: false }, { path: 'evals/README.md', deep: false }, { path: 'evals/INTERVIEW.md', deep: false });
const known = new Set(order.map((o) => o.path));

/** The small part of Markdown these pages use. @param {string} md @param {string} from path of the page */
function html(md, from) {
  const skill = /^skills\/[^/]+\//.exec(from)?.[0] ?? '';
  /** @param {string} p */
  const target = (p) => [posix.join(posix.dirname(from), p), posix.join(skill, p), p].find((x) => known.has(x));
  /** @param {string} s */
  const inline = (s) => {
    /** @type {string[]} */ const keep = [];
    const hold = (/** @type {string} */ x) => `\u0000${keep.push(x) - 1}\u0000`;
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => { const t = target(c); return hold(t ? `<a href="#${slug(t)}"><code>${c}</code></a>` : `<code>${c}</code>`); })
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => { const k = target(u.split('#')[0]); return k ? `<a href="#${slug(k)}">${t}</a>` : /^https?:/.test(u) ? `<a href="${u}">${t}</a>` : t; })
      .replace(/\[(S\d+)\]/g, '<a href="#wiki-sources">[$1]</a>')
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^\w*])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<i>$2</i>')
      .replace(/\u0000(\d+)\u0000/g, (_, i) => keep[Number(i)]);
  };
  const lines = md.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n');
  /** @type {string[]} */ const out = [];
  let i = 0;
  const item = /^(\s*)([-*]|\d+\.)\s+(.*)$/;
  /** @param {number} indent @returns {string} */
  const listAt = (indent) => {
    const ordered = /\d/.test(/** @type {RegExpExecArray} */ (item.exec(lines[i]))[2]);
    let s = '';
    while (i < lines.length) {
      const m = item.exec(lines[i]);
      if (!m || m[1].length < indent) break;
      let body = m[3]; i += 1; let nested = '';
      while (i < lines.length && lines[i].trim() !== '') { const n = item.exec(lines[i]); if (n && n[1].length > m[1].length) nested += listAt(n[1].length); else if (n || !/^\s/.test(lines[i])) break; else { body += ` ${lines[i].trim()}`; i += 1; } }
      s += `<li>${inline(body.replace(/^\[ \] /, '☐ '))}${nested}</li>`;
      if (lines[i]?.trim() === '' && item.exec(lines[i + 1] ?? '')) i += 1;
    }
    return ordered ? `<ol>${s}</ol>` : `<ul>${s}</ul>`;
  };
  while (i < lines.length) {
    const l = lines[i];
    if (l.trim() === '') { i += 1; continue; }
    if (l.startsWith('```')) { let c = ''; i += 1; while (i < lines.length && !lines[i].startsWith('```')) { c += `${lines[i]}\n`; i += 1; } i += 1; out.push(`<pre><code>${esc(c)}</code></pre>`); continue; }
    const h = /^(#{1,4})\s+(.*)$/.exec(l);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i += 1; continue; }
    if (/^---+$/.test(l)) { i += 1; continue; }
    if (l.startsWith('|')) {
      /** @type {string[][]} */ const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) { rows.push(lines[i].replace(/^\||\|\s*$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'))); i += 1; }
      const [head, , ...body] = rows;
      out.push(`<div class="scroll"><table>${head.some(Boolean) ? `<thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (l.startsWith('>')) { let q = ''; while (i < lines.length && lines[i].startsWith('>')) { q += `${lines[i].replace(/^>\s?/, '')}\n`; i += 1; } out.push(`<blockquote>${html(q, from)}</blockquote>`); continue; }
    if (item.test(l)) { out.push(listAt(/** @type {RegExpExecArray} */ (item.exec(l))[1].length)); continue; }
    let p = l.trim(); i += 1;
    while (i < lines.length && lines[i].trim() !== '' && !/^(#|\||>|```)/.test(lines[i]) && !item.test(lines[i])) { p += ` ${lines[i].trim()}`; i += 1; }
    out.push(`<p>${inline(p)}</p>`);
  }
  return out.join('\n');
}

const P = order.map(({ path, deep }) => {
  if (!existsSync(join(ROOT, path))) throw new Error(`${path} is missing`);
  const md = read(path);
  const heading = (/^# (.*)$/m.exec(md)?.[1] ?? path).replace(/`/g, '');
  const name = /^skills\/([^/]+)\/SKILL\.md$/.exec(path)?.[1];
  return { id: slug(path), path, deep, title: name ?? heading.replace(/: what is known$/, ', the evidence'), html: html(md, path) };
});
const json = (/** @type {string} */ f) => JSON.parse(read(`research/${f}`));
writeFileSync(join(ROOT, 'docs/atlas/data.js'), `window.ATLAS=${JSON.stringify({ D: json('domain.json'), Y: json('yardsticks.json'), C: json('contract.json'), P }).replace(/</g, '\\u003c')};\n`);
copyFileSync(join(ROOT, 'docs/atlas/template.html'), join(ROOT, 'docs/atlas/index.html'));
console.log(`docs/atlas: ${P.length} pages`);
