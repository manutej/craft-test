// @ts-check
// Repository lint. Holds the nested disclosure together: every page reachable, every source id listed, every layer within budget.
//   node scripts/validate.mjs [root]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), '..'));
/** @type {string[]} */ const problems = [];
let checks = 0;
/** @param {unknown} ok @param {string} message */
const must = (ok, message) => { checks += 1; if (!ok) problems.push(message); };
/** @param {string} p */
const rel = (p) => relative(ROOT, p).replaceAll('\\', '/');
/** @param {string} p */
const text = (p) => readFileSync(p, 'utf8');
/** @param {string} s */
const words = (s) => s.split(/\s+/).filter(Boolean).length;
/** @param {string} dir @returns {string[]} */
const files = (dir) => readdirSync(dir).flatMap((n) => {
  if (['node_modules', '.git'].includes(n)) return [];
  const p = join(dir, n);
  return statSync(p).isDirectory() ? files(p) : [p];
});
/** @param {string} p @returns {any} */
const json = (p) => { try { return JSON.parse(text(p)); } catch (e) { must(false, `${rel(p)}: ${e instanceof Error ? e.message : e}`); return {}; } };

// 1. Manifests agree.
const plugin = json(join(ROOT, '.claude-plugin/plugin.json'));
const market = json(join(ROOT, '.claude-plugin/marketplace.json'));
for (const k of ['name', 'version', 'description']) must(plugin[k], `plugin.json: ${k} is missing`);
must(market.plugins?.[0]?.version === plugin.version, 'marketplace.json and plugin.json give different versions');
must(market.plugins?.[0]?.name === plugin.name, 'marketplace.json and plugin.json give different names');

const md = files(ROOT).filter((f) => f.endsWith('.md'));
const skillNames = readdirSync(join(ROOT, 'skills')).filter((n) => statSync(join(ROOT, 'skills', n)).isDirectory());

// 2. Every path a page points to exists. Braces expand; <placeholders> and other repositories' files are not paths here.
/** @type {Map<string, Set<string>>} */ const links = new Map();
/** @param {string} s @returns {string[]} */
const expand = (s) => { const m = /\{([^}]+)\}/.exec(s); return m ? m[1].split(',').flatMap((x) => expand(s.replace(m[0], x))) : [s]; };
for (const f of md) {
  const out = new Set();
  links.set(f, out);
  if (rel(f).startsWith('dist/')) continue; // generated copies keep the source's wording
  const body = text(f).replace(/```[\s\S]*?```/g, '');
  const found = [...body.matchAll(/`([^`\s]+\.(?:md|mjs|json))`|\]\(([^)#\s]+)(?:#[^)]*)?\)/g)].map((m) => m[1] ?? m[2]);
  for (const raw of found.flatMap(expand)) {
    if (/^(https?:|mailto:)|[<>*]|^\.github\/copilot/.test(raw)) continue;
    const bare = !raw.includes('/');
    const inSkill = /^skills\/[^/]+\//.exec(rel(f))?.[0];
    const bases = [dirname(f), ROOT, ...(inSkill ? [join(ROOT, inSkill)] : [])];
    const hit = bases.map((b) => resolve(b, raw)).find((p) => p.startsWith(ROOT) && existsSync(p));
    if (hit) out.add(hit);
    else if (!bare) must(false, `${rel(f)}: points to ${raw}, which does not exist`);
    else if (!['plan.json', 'results.json', 'ESCAPES.md', 'CLAUDE.md', 'AGENTS.md', 'copilot-instructions.md'].includes(raw)) must(false, `${rel(f)}: points to ${raw}, which does not exist`);
    checks += 1;
  }
}

// 3. Skills: frontmatter, budget, sections, and every playbook listed in its own skill.
for (const name of skillNames) {
  const f = join(ROOT, 'skills', name, 'SKILL.md');
  must(existsSync(f), `skills/${name}: no SKILL.md`);
  if (!existsSync(f)) continue;
  const s = text(f);
  const front = /^---\n([\s\S]*?)\n---\n/.exec(s)?.[1] ?? '';
  must(new RegExp(`^name: ${name}$`, 'm').test(front), `skills/${name}: frontmatter name must be "${name}"`);
  const description = front.replace(/[\s\S]*description: >-\n/, '').replace(/\s+/g, ' ').trim();
  must(description.length > 100 && description.length <= 1024, `skills/${name}: description is ${description.length} characters (100 to 1024)`);
  must(!/[<>]/.test(description), `skills/${name}: angle brackets in the description`);
  must(words(s) <= 1000, `skills/${name}/SKILL.md: ${words(s)} words; move detail into references/`);
  must(/^## Read when$/m.test(s), `skills/${name}: no "Read when" table`);
  if (name !== 'test-lead') for (const h of ['Red flags', 'Findings']) must(new RegExp(`^## ${h}$`, 'm').test(s), `skills/${name}: no "${h}" section`);
  const refs = join(ROOT, 'skills', name, 'references');
  must(existsSync(refs) && readdirSync(refs).length > 0, `skills/${name}: no playbooks`);
  for (const r of existsSync(refs) ? readdirSync(refs) : []) {
    const p = join(refs, r);
    must(links.get(f)?.has(p), `${rel(p)}: not reachable from its SKILL.md`);
    must(/\*\*Read when\*\*/.test(text(p)), `${rel(p)}: does not say when to read it`);
    must(words(text(p)) <= 850, `${rel(p)}: ${words(text(p))} words; split it`);
  }
}

// 4. The rules page and the map name every skill, and no skill that does not exist.
for (const page of ['RULES.md', 'wiki/MAP.md', 'README.md']) {
  const s = text(join(ROOT, page));
  for (const n of skillNames) must(s.includes(n), `${page}: does not mention ${n}`);
}
for (const f of md) for (const m of text(f).matchAll(/craft-test:([a-z-]+)/g)) must(skillNames.includes(m[1]), `${rel(f)}: craft-test:${m[1]} is not a skill`);

// 5. Rule ids quoted in findings exist where they are claimed.
for (const f of md) for (const m of text(f).matchAll(/\[([a-z-]+) · ([A-Z]{2}\d+) · (?:HIGH|MED|LOW)\]/g)) {
  const s = skillNames.includes(m[1]) ? text(join(ROOT, 'skills', m[1], 'SKILL.md')) : '';
  must(s.includes(`**${m[2]}.`), `${rel(f)}: quotes ${m[1]} ${m[2]}, which is not defined`);
}

// 6. Sources: every [Sxx] is listed, and every listed source is used by a page or by the map.
const listed = new Set([...text(join(ROOT, 'wiki/SOURCES.md')).matchAll(/^\| (S\d+) \|/gm)].map((m) => m[1]));
const cited = new Set();
for (const f of md.filter((x) => !x.endsWith('SOURCES.md'))) for (const m of text(f).matchAll(/\[(S\d+)\]/g)) { cited.add(m[1]); must(listed.has(m[1]), `${rel(f)}: ${m[1]} is not in SOURCES.md`); }
for (const f of ['domain.json', 'yardsticks.json']) for (const m of text(join(ROOT, 'research', f)).matchAll(/"(S\d+)"/g)) { cited.add(m[1]); must(listed.has(m[1]), `research/${f}: ${m[1]} is not in SOURCES.md`); }
for (const s of listed) must(cited.has(s), `SOURCES.md: ${s} is cited nowhere`);

// 7. Everything can be reached from the two front doors.
const seen = new Set();
const queue = [join(ROOT, 'README.md'), join(ROOT, 'RULES.md'), ...skillNames.map((n) => join(ROOT, 'skills', n, 'SKILL.md'))];
while (queue.length) { const f = /** @type {string} */ (queue.pop()); if (seen.has(f)) continue; seen.add(f); for (const l of links.get(f) ?? []) queue.push(l); }
for (const f of md) if (!/^(dist|commands|\.github)\//.test(rel(f))) must(seen.has(f), `${rel(f)}: no page leads here`);

console.log(`craft-test validate: ${checks} checks over ${skillNames.length} skills and ${md.length} pages`);
for (const p of [...new Set(problems)]) console.log(`  x ${p}`);
console.log(problems.length ? `${new Set(problems).size} problems` : 'all pass');
process.exit(problems.length ? 1 : 0);
