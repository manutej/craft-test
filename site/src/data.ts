import {
  Binoculars, Blocks, Bot, Compass, Database, FlaskConical, Gauge, Layers, ListChecks,
  MousePointerClick, Repeat, Rocket, Scale, Target, Users,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const REPO_URL = 'https://github.com/manutej/craft-test'
export const CRAFT_URL = 'https://craft-pink-six.vercel.app'
export const ATLAS_URL = '/atlas/index.html'

/** A handbook page inside the atlas. */
export const page = (id: string) => `${ATLAS_URL}#${id}`

export interface Skill {
  name: string
  icon: LucideIcon
  blurb: string
  catches: string
}

/** Short forms of each skills/<name>/SKILL.md. The router comes first. */
export const SKILLS: Skill[] = [
  { name: 'test-lead', icon: Compass, blurb: 'The router. Picks the few skills that apply and gives one verdict.', catches: 'ten opinions and no decision' },
  { name: 'risk-first-strategy', icon: Target, blurb: 'What to test, how much, in what order, and when to stop.', catches: 'tests that follow the file tree' },
  { name: 'case-design', icon: ListChecks, blurb: 'Choosing inputs on purpose: boundaries, tables, states, properties.', catches: 'ten cases from one class' },
  { name: 'oracle-discipline', icon: Scale, blurb: 'What "correct" means, and who says so.', catches: 'expected values pasted from output' },
  { name: 'right-level', icon: Layers, blurb: 'Unit, service or end to end. What to keep real and what to fake.', catches: 'mocking the thing under test' },
  { name: 'suite-strength', icon: FlaskConical, blurb: 'Can these tests catch anything? Plant a bug and see.', catches: 'tests that cannot fail' },
  { name: 'service-testing', icon: Database, blurb: 'APIs, queues, jobs, data and migrations.', catches: 'a 200 with nothing saved' },
  { name: 'ui-testing', icon: MousePointerClick, blurb: 'Browser and mobile, found and judged the way people do.', catches: 'self-healing that clicks the wrong button' },
  { name: 'quality-attributes', icon: Gauge, blurb: 'Speed, security, accessibility, resilience, locale.', catches: 'averages that hide the slowest users' },
  { name: 'determinism', icon: Repeat, blurb: 'Flaky tests, data, environments, time.', catches: '"just re-run it"' },
  { name: 'explore-and-report', icon: Binoculars, blurb: 'Finding what nobody scripted, and reporting it so it gets fixed.', catches: 'stopping at the first symptom' },
  { name: 'release-evidence', icon: Rocket, blurb: 'Gates, triage, go or no-go, and learning from escapes.', catches: 'gates that pass when nothing ran' },
  { name: 'agent-written-tests', icon: Bot, blurb: 'Keeps AI-written tests honest, and tests AI features.', catches: 'assertions loosened to get to green' },
  { name: 'operadic-testing', icon: Blocks, blurb: 'Systems made of parts: what to test where, and which seam broke.', catches: 'works alone, fails together' },
  { name: 'testing-as-work', icon: Users, blurb: 'Estimates, UAT, audits, metrics, upgrades, people.', catches: 'bug counts used as KPIs' },
]

/** The six laws, from RULES.md. */
export const LAWS = [
  { id: 'G1', law: 'Every test answers a question someone needs answered.', broken: 'Tests follow the file tree. Effort is spread evenly.' },
  { id: 'G2', law: 'The expected result comes from outside the code under test.', broken: 'Expected values were pasted from output.' },
  { id: 'G3', law: 'A check counts once it has been seen to fail for the right reason.', broken: 'Nobody ever saw it red.' },
  { id: 'G4', law: 'Same code, same answer.', broken: '"Just re-run it." Sleeps. A lucky order.' },
  { id: 'G5', law: 'Parts that pass do not make a whole that passes.', broken: 'Both sides are tested only against their own mocks.' },
  { id: 'G6', law: 'Say what you know, how you know it, and what you did not look at.', broken: '"All tests pass", with no command and no list of gaps.' },
]

/** What each step of the process hands on, with its hand-off law (RULES.md). */
export const STEPS = [
  { name: 'Frame', gives: 'who decides what, by when', law: 'Every risk names who is hurt and how.' },
  { name: 'Map', gives: 'ranked risks, with "not testing" listed', law: 'Every case names the risk it serves.' },
  { name: 'Design', gives: 'inputs, and expected results with their source', law: 'The expected result is written before the code is run.' },
  { name: 'Place', gives: 'level, real or stand-in, environment', law: 'Use the cheapest level that can still see the failure.' },
  { name: 'Build', gives: 'a check seen red, then green', law: 'A result carries revision, command, seed and environment.' },
  { name: 'Run and triage', gives: 'every red classified, with evidence', law: '"Flaky" is a symptom, not a cause.' },
  { name: 'Report', gives: 'what we know, doubt and skipped', law: 'The decider has an answer, with the gaps in it.' },
  { name: 'Learn', gives: 'a kept case and a changed risk map', law: 'Every escape changes the map, not only the suite.' },
]

export interface CodeLine {
  text: string
  tone?: 'muted' | 'danger' | 'good' | 'accent'
}
export interface CodeSample {
  filename: string
  lang: string
  lines: CodeLine[]
}
export interface Case {
  id: string
  label: string
  title: string
  rule: string
  skill: string
  before: CodeSample
  beforeNote: string
  after: CodeSample
  afterNote: string
}

const L = (text: string, tone?: CodeLine['tone']): CodeLine => ({ text, tone })

export const CASES: Case[] = [
  {
    id: 'pasted', label: 'Pasted answer', title: 'The test that protects the bug', rule: 'OR1', skill: 'oracle-discipline',
    before: { filename: 'test_refund.py', lang: 'python', lines: [
      L('# policy 4.2: keep a 10% fee, round the refund up', 'muted'),
      L('def test_refund():'),
      L('    # ran it, copied what it printed', 'muted'),
      L('    assert refund("19.99") == Decimal("17.99")', 'danger'),
    ] },
    beforeNote: 'The code rounds 17.991 to the nearest cent. The policy says up. This test now fails anyone who fixes it.',
    after: { filename: 'test_refund.py', lang: 'python', lines: [
      L('# policy 4.2: keep a 10% fee, round the refund up', 'muted'),
      L('def test_refund_rounds_in_the_customers_favour():'),
      L('    # 19.99 x 0.9 = 17.991, rounded up', 'muted'),
      L('    assert refund("19.99") == Decimal("18.00")', 'good'),
    ] },
    afterNote: 'Worked out by hand, from the policy, before running anything. It goes red, and the bug is found.',
  },
  {
    id: 'mock', label: 'Mocked subject', title: 'Green, and nothing was tested', rule: 'RL5', skill: 'right-level',
    before: { filename: 'PricingServiceTest.java', lang: 'java', lines: [
      L('@Test void appliesDiscount() {'),
      L('  var pricing = mock(PricingService.class);', 'danger'),
      L('  when(pricing.total(cart)).thenReturn(90);'),
      L('  assertEquals(90, pricing.total(cart));', 'danger'),
      L('}'),
    ] },
    beforeNote: 'It checks that the mocking library works. Delete the discount code and it stays green.',
    after: { filename: 'PricingServiceTest.java', lang: 'java', lines: [
      L('@Test void tenPercentOffFromOneHundred() {'),
      L('  var pricing = new PricingService(new FixedRates(10));', 'accent'),
      L('  assertEquals(99, pricing.total(cartOf(99)));', 'good'),
      L('  assertEquals(90, pricing.total(cartOf(100)));', 'good'),
      L('}'),
    ] },
    afterNote: 'Real pricing, with a fake only for the outside rates. Both sides of the limit are checked.',
  },
  {
    id: 'twice', label: 'Sent twice', title: 'The customer who paid twice', rule: 'SV3', skill: 'service-testing',
    before: { filename: 'test_charge_api.py', lang: 'python', lines: [
      L('def test_charge(client):'),
      L('    r = client.post("/charges", json=ORDER)'),
      L('    assert r.status_code == 201', 'danger'),
    ] },
    beforeNote: 'A reply gets lost, the app retries, and the card is charged again. This test cannot see it.',
    after: { filename: 'test_charge_api.py', lang: 'python', lines: [
      L('def test_a_retry_charges_once(client, ledger):'),
      L('    key = {"Idempotency-Key": "order-7"}', 'accent'),
      L('    first = client.post("/charges", json=ORDER, headers=key)'),
      L('    again = client.post("/charges", json=ORDER, headers=key)'),
      L('    assert first.json()["id"] == again.json()["id"]', 'good'),
      L('    assert ledger.total("order-7") == 4200', 'good'),
    ] },
    afterNote: 'Same key, one effect. It checks the answer and the money, not only the status.',
  },
  {
    id: 'flaky', label: '"Just flaky"', title: 'The sleep that hides a race', rule: 'DT2', skill: 'determinism',
    before: { filename: 'OrderFlowTest.java', lang: 'java', lines: [
      L('@RetryingTest(3)', 'danger'),
      L('void orderIsConfirmed() throws Exception {'),
      L('  orders.place(order);'),
      L('  Thread.sleep(2000);', 'danger'),
      L('  assertEquals(CONFIRMED, orders.status(order.id()));'),
      L('}'),
    ] },
    beforeNote: 'Passes on the second try, so nobody asks why the first one failed. Users do not get three tries.',
    after: { filename: 'OrderFlowTest.java', lang: 'java', lines: [
      L('@Test void orderIsConfirmed() {'),
      L('  orders.place(order);'),
      L('  await().atMost(ofSeconds(5)).untilAsserted(() ->', 'accent'),
      L('    assertEquals(CONFIRMED, orders.status(order.id())));', 'good'),
      L('}'),
    ] },
    afterNote: 'Waits for the condition, with a limit and no retry. If it still fails sometimes, that is a finding.',
  },
  {
    id: 'heal', label: 'Self-healing', title: 'The repair that changed the test', rule: 'UI8', skill: 'ui-testing',
    before: { filename: 'checkout.spec.ts', lang: 'typescript', lines: [
      L('// "healed": the Pay button was not found', 'muted'),
      L("await page.locator('.btn-primary').first().click()", 'danger'),
      L("await expect(page.locator('.toast')).toBeVisible()", 'danger'),
    ] },
    beforeNote: 'It now clicks "Save for later", sees a message and passes. Nobody can pay.',
    after: { filename: 'checkout.spec.ts', lang: 'typescript', lines: [
      L("await page.getByRole('button', { name: 'Pay' }).click()", 'accent'),
      L("await expect(page.getByRole('heading', {"),
      L("  name: 'Order confirmed' })).toBeVisible()", 'good'),
    ] },
    afterNote: 'A repair may change how you find the button. Same role, same name, same assertion, or it is a product change.',
  },
  {
    id: 'gate', label: 'Empty gate', title: 'The build that passed because nothing ran', rule: 'RE1', skill: 'release-evidence',
    before: { filename: 'ci.yml', lang: 'yaml', lines: [
      L('- run: pytest -m smoke || true', 'danger'),
      L('- run: ./deploy.sh production'),
    ] },
    beforeNote: 'The marker was renamed last month. Zero tests collected, green build, straight to production.',
    after: { filename: 'ci.yml', lang: 'yaml', lines: [
      L('# pytest exits with 5 when it collects nothing', 'muted'),
      L('- run: pytest -m smoke --strict-markers', 'good'),
      L('- run: ./deploy.sh production'),
    ] },
    afterNote: 'No tests, a crash or a timeout all mean red. Break it on purpose once a quarter to be sure.',
  },
]

/** The backend example's real output: skills/operadic-testing/examples/backend/run.mjs */
export const FAULTS = [
  { id: 'box', label: 'A part is wrong', units: true, e2e: true, at: 'box:orders/pricing', lit: 'pricing', says: 'Pricing breaks its own promise. Look inside it, nowhere else.' },
  { id: 'seam', label: 'Two parts disagree', units: false, e2e: true, at: 'seam:orders:checkout.amount>payments.amount', lit: 'seam', says: 'Both sides pass their own tests. They read the amount differently.' },
  { id: 'undrawn', label: 'A hidden coupling', units: false, e2e: true, at: 'whole:orders', lit: 'whole', says: 'Every part and seam passes, the whole fails. Something is connected that nobody drew.' },
  { id: 'stand-in', label: 'A fake has drifted', units: false, e2e: false, at: 'stand-in:orders:fakeInventory~inventory', lit: 'inventory', says: 'Everything else is green. The fake no longer behaves like the real inventory.' },
] as const

export interface Platform {
  id: string
  name: string
  mark: string
  tagline: string
  target: string
  command: string
  note?: string
}

const RAW = 'https://raw.githubusercontent.com/manutej/craft-test/main'

export const PLATFORMS: Platform[] = [
  { id: 'claude-code', name: 'Claude Code', mark: 'C', tagline: 'The full plugin: 14 skills, the router, /test-plan and /test-review.', target: 'in a Claude Code session',
    command: '/plugin marketplace add manutej/craft-test\n/plugin install craft-test@craft-test', note: 'Then try /test-review on a pull request, or ask "what gets past our tests?"' },
  { id: 'copilot', name: 'Copilot CLI', mark: 'G', tagline: 'The same full plugin: all the skills and both commands.', target: 'your terminal',
    command: 'copilot plugin marketplace add manutej/craft-test\ncopilot plugin install craft-test@craft-test', note: 'VS Code: run "Chat: Install Plugin from Source" and enter https://github.com/manutej/craft-test' },
  { id: 'copilot-team', name: 'Copilot for a team', mark: 'T', tagline: 'Commit one file and everyone on the repository gets the plugin, cloud agent included.', target: '.github/copilot/settings.json',
    command: `{
  "extraKnownMarketplaces": {
    "craft-test": {
      "source": { "source": "github", "repo": "manutej/craft-test" }
    }
  },
  "enabledPlugins": { "craft-test@craft-test": true }
}`, note: 'JetBrains, or plugins switched off? Copy dist/github-copilot/.github from the repository instead.' },
  { id: 'cursor', name: 'Cursor', mark: 'U', tagline: 'A project rule, always applied.', target: '.cursor/rules/craft-test.mdc',
    command: `mkdir -p .cursor/rules\ncurl -fsSL ${RAW}/dist/cursor/craft-test.mdc \\\n  -o .cursor/rules/craft-test.mdc` },
  { id: 'agents', name: 'Codex and AGENTS.md', mark: 'A', tagline: 'For any tool that reads AGENTS.md.', target: 'AGENTS.md',
    command: `curl -fsSL ${RAW}/RULES.md >> AGENTS.md`, note: 'This adds to the file and keeps what is there. The deeper pages load only where the plugin is installed.' },
  { id: 'map', name: 'Just the map', mark: 'M', tagline: 'No agent needed. Ask what your suite misses. Node 18 or later, nothing to install.', target: 'your terminal',
    command: 'git clone https://github.com/manutej/craft-test && cd craft-test\nnode scripts/atlas.mjs gaps --have unit,mocked,journeys' },
]
