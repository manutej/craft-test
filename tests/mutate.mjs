// @ts-check
// Plants one bug at a time in the operadic checker and requires its tests to go red. Our own SS4, applied to ourselves.
//   node tests/mutate.mjs
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = fileURLToPath(new URL('../skills/operadic-testing/scripts/', import.meta.url));
/** @type {Record<string, string>} */ const code = { 'lib.mjs': readFileSync(`${src}lib.mjs`, 'utf8'), 'optest.mjs': readFileSync(`${src}optest.mjs`, 'utf8') };
/** @type {[string, string, string, string][]} file, what, from, to */
const bugs = [
  ['lib.mjs', 'fail needs all checks to fail', "rs.includes('fail') ?", "rs.length && rs.every((r) => r === 'fail') ?"],
  ['lib.mjs', 'any pass is a pass', "rs.every((r) => r === 'pass')", "rs.some((r) => r === 'pass')"],
  ['lib.mjs', 'no checks is a pass', "rs.length > 0 && rs.every", 'rs.every'],
  ['lib.mjs', 'missing result is a pass', "results[c] : 'skip'", "results[c] : 'pass'"],
  ['lib.mjs', 'blank names count', ".filter((s) => s.trim() !== '')", ''],
  ['lib.mjs', 'boundary never compared', 'if (lost.length) add', 'if (false) add'],
  ['lib.mjs', 'boundary compared backwards', 'p.accepts.filter((c) => !p.sends?.includes(c))', 'p.sends.filter((c) => !p.accepts?.includes(c))'],
  ['lib.mjs', 'unhandled case ignored', 'if (missed.length) add', 'if (false) add'],
  ['lib.mjs', 'meaning is only a gap', "add('error', where, `meaning differs", "add('gap', where, `meaning differs"],
  ['lib.mjs', 'bad far end ignored', "if (typeof b === 'string') add('error', where, b);", ''],
  ['lib.mjs', 'direction ignored', "pick(side === 'from' ? c.out : c.in)", 'pick({ ...c.out, ...c.in })'],
  ['lib.mjs', 'own direction ignored', "pick(side === 'from' ? box.in : box.out)", 'pick({ ...box.in, ...box.out })'],
  ['lib.mjs', 'double feed allowed', 'if (fed.has(w.to) &&', 'if (false &&'],
  ['lib.mjs', 'merge ignored', "&& !(typeof b !== 'string' && b.merge)", ''],
  ['lib.mjs', 'unfed input is fine', "if (!fed.has(`${name}.${p}`) && !port.optional) add('error'", "if (false) add('error'"],
  ['lib.mjs', 'optional ignored', "if (!fed.has(`${name}.${p}`) && !port.optional)", 'if (!fed.has(`${name}.${p}`))'],
  ['lib.mjs', 'duplicate ids allowed', 'if (ids.has(o.id)) add', 'if (false) add'],
  ['lib.mjs', 'seam id drops its target', '`seam:${at}:${w.from}>${w.to}`', '`seam:${at}:${w.from}`'],
  ['lib.mjs', 'stand-in hides a red whole', "'fail') out.push({ kind: 'stand-in'", "'fail' && ++real) out.push({ kind: 'stand-in'"],
  ['lib.mjs', 'stand-ins in leaves unread', "if (isLeaf(box)) return real;", 'if (isLeaf(box)) { while (out.at(-1)?.kind === "stand-in") out.pop(); return real; }'],
  ['lib.mjs', 'child suspects not counted', 'real += visit(child', 'visit(child'],
  ['lib.mjs', 'unknown never reported', 'out.push(blind.length', 'out.push(false'],
  ['lib.mjs', 'undrawn not counted upward', "real += 1;\n      out.push(blind.length", 'out.push(blind.length'],
  ['lib.mjs', 'masked on an unrun whole', "whole === 'pass' && real > 0", "whole !== 'fail' && real > 0"],
  ['lib.mjs', 'boundary wires become seams', 'if (!isBoundary(w)) {', '{'],
  ['lib.mjs', 'accepted gap still an obligation', 'if (!o.accepted) out.push', 'out.push'],
  ['lib.mjs', 'unknown fields accepted', 'if (!Object.hasOwn(fields, k)) out.push', 'if (false) out.push'],
  ['lib.mjs', 'any name accepted', "if (!NAME.test(k)) out.push", 'if (false) out.push'],
  ['lib.mjs', 'seam counts as one case', 'Math.max(1, p.sends?.length ?? 1)', '1'],
  ['optest.mjs', 'check always exits 0', 'process.exit(errors ? 1 : gaps ? 2 : 0)', 'process.exit(0)'],
  ['optest.mjs', 'locate runs on a broken plan', 'if (errors.length) refuse', 'if (false) refuse'],
  ['optest.mjs', 'suspects do not fail', 'process.exit(suspects.length || failedStray.length ? 1', 'process.exit(failedStray.length ? 1'],
  ['optest.mjs', 'failed stray ignored', 'suspects.length || failedStray.length ? 1', 'suspects.length ? 1'],
  ['optest.mjs', 'unrun is fine', ': blind.length ? 2 : 0', ': 0'],
  ['optest.mjs', 'odd results accepted', "typeof r !== 'string' || !['pass', 'fail', 'skip'].includes(r)", "!['pass', 'fail', 'skip'].includes(String(r))"],
];
const test = fileURLToPath(new URL('./optest.test.mjs', import.meta.url));
/** @param {Record<string, string>} files */
const passes = (files) => {
  const dir = mkdtempSync(join(tmpdir(), 'mutant-'));
  for (const [f, s] of Object.entries(files)) writeFileSync(join(dir, f), s);
  return spawnSync(process.execPath, [test], { encoding: 'utf8', env: { ...process.env, OPTEST_SCRIPTS: dir } }).status === 0;
};
if (!passes(code)) { console.log('the tests fail without any planted bug'); process.exit(1); }
let alive = 0;
for (const [file, what, from, to] of bugs) {
  if (!code[file].includes(from)) { alive += 1; console.log(`  stale     ${what}: the line it changes is gone`); continue; }
  if (passes({ ...code, [file]: code[file].replace(from, () => to) })) { alive += 1; console.log(`  SURVIVED  ${what}`); }
}
console.log(`${bugs.length - alive} of ${bugs.length} planted bugs caught`);
process.exit(alive ? 1 : 0);
