// @ts-check
// The repository lint has to be able to fail. Each case breaks a copy in one way.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
/** @param {(root: string) => void} breakIt */
function lint(breakIt) {
  const dir = mkdtempSync(join(tmpdir(), 'craft-test-'));
  cpSync(ROOT, dir, { recursive: true, filter: (p) => !/[\\/](\.git|node_modules)([\\/]|$)/.test(p) });
  breakIt(dir);
  const r = spawnSync(process.execPath, [join(ROOT, 'scripts/validate.mjs'), dir], { encoding: 'utf8' });
  rmSync(dir, { recursive: true, force: true });
  return r;
}
/** @param {string} root @param {string} file @param {string} from @param {string} to */
const edit = (root, file, from, to) => {
  const p = join(root, file);
  const s = readFileSync(p, 'utf8');
  assert.ok(s.includes(from), `${file} no longer contains "${from}"`);
  writeFileSync(p, s.split(from).join(to));
};

test('the repository passes its own lint', () => { const r = lint(() => {}); assert.equal(r.status, 0, r.stdout); });

/** @type {[string, (root: string) => void, RegExp][]} */
const faults = [
  ['a playbook nobody links to', (d) => writeFileSync(join(d, 'skills/ui-testing/references/lost.md'), '**Read when** never.'), /lost\.md: not reachable/],
  ['a deleted playbook', (d) => rmSync(join(d, 'skills/ui-testing/references/mobile.md')), /mobile\.md, which does not exist/],
  ['an unknown source', (d) => edit(d, 'wiki/ui.md', '[S26]', '[S99]'), /S99 is not in SOURCES/],
  ['a rule id that does not exist', (d) => edit(d, 'skills/ui-testing/SKILL.md', '· UI2 ·', '· UI77 ·'), /UI77, which is not defined/],
  ['a skill missing from the rules page', (d) => edit(d, 'RULES.md', 'determinism', 'stability'), /RULES\.md: does not mention determinism/],
  ['a wrong frontmatter name', (d) => edit(d, 'skills/right-level/SKILL.md', 'name: right-level', 'name: level'), /frontmatter name must be "right-level"/],
  ['versions that differ', (d) => edit(d, '.claude-plugin/plugin.json', '"version": "', '"version": "9'), /different versions/],
  ['a wiki page nobody links to', (d) => writeFileSync(join(d, 'wiki/lost.md'), '# Lost'), /wiki\/lost\.md: no page leads here/],
];
for (const [name, breakIt, expected] of faults) {
  test(`the lint catches ${name}`, () => { const r = lint(breakIt); assert.equal(r.status, 1, r.stdout); assert.match(r.stdout, expected); });
}
