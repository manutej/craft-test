// @ts-check
// Writes the Cursor and GitHub Copilot ports from the one source. Run after editing RULES.md or a skill.
//   node scripts/gen-ports.mjs          write
//   node scripts/gen-ports.mjs --check  fail if the ports are out of date
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
/** @param {string} p */
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
/** @type {Record<string, string>} */ const out = {};
const rules = read('RULES.md');

out['dist/cursor/craft-test.mdc'] = `---\ndescription: craft-test, senior test-engineer guardrails\nglobs:\nalwaysApply: true\n---\n\n${rules}`;
out['dist/github-copilot/.github/copilot-instructions.md'] = rules;

// Skill pages travel without their playbooks here, so drop the "Read when" table, the frontmatter and source ids.
const TESTS = '**/*test*,**/*Test*,**/*spec*,**/tests/**,**/e2e/**,**/__tests__/**';
/** @type {Record<string, string>} */ const APPLY = { 'release-evidence': '.github/workflows/**,**/*.yml,**/*.yaml', 'ui-testing': '**/e2e/**,**/*.spec.ts,**/*.spec.js,**/*.test.tsx' };
for (const name of readdirSync(join(ROOT, 'skills')).filter((n) => n !== 'test-lead')) {
  const body = read(`skills/${name}/SKILL.md`).replace(/^---\n[\s\S]*?\n---\n/, '').replace(/\n## Read when\n[\s\S]*$/, '\n').replace(/ ?(\[S\d+\])+/g, '').replace(/ → `references\/[^`]+`/g, '');
  out[`dist/github-copilot/.github/instructions/${name}.instructions.md`] = `---\napplyTo: '${APPLY[name] ?? TESTS}'\n---\n${body}`;
}
for (const c of ['test-review', 'test-plan']) {
  const s = read(`commands/${c}.md`);
  const description = /^description: (.*)$/m.exec(s)?.[1] ?? c;
  const lead = read('skills/test-lead/SKILL.md').replace(/^---\n[\s\S]*?\n---\n/, '').replace(/\n## Read when\n[\s\S]*$/, '\n');
  const body = s.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/```\n!`[^\n]*`\n```\n/g, '').replaceAll('$ARGUMENTS', '${input:target}');
  out[`dist/github-copilot/.github/prompts/${c}.prompt.md`] = `---\ndescription: ${description}\n---\n${body}\n---\n${lead}`;
}

const check = process.argv.includes('--check');
let stale = 0;
for (const [p, content] of Object.entries(out)) {
  const full = join(ROOT, p);
  if (existsSync(full) && readFileSync(full, 'utf8') === content) continue;
  stale += 1;
  if (check) console.log(`out of date: ${p}`);
  else { mkdirSync(dirname(full), { recursive: true }); writeFileSync(full, content); console.log(`wrote ${p}`); }
}
/** @param {string} dir @returns {string[]} */
const walk = (dir) => readdirSync(join(ROOT, dir)).flatMap((n) => (statSync(join(ROOT, dir, n)).isDirectory() ? walk(`${dir}/${n}`) : [`${dir}/${n}`]));
for (const f of walk('dist')) if (!(f in out)) { stale += 1; console.log(`nobody generates ${f}; delete it`); }
console.log(`${Object.keys(out).length} ports, ${stale} ${check ? 'out of date' : 'written'}`);
process.exit(check && stale ? 1 : 0);
