import { useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { GithubIcon } from './components/GithubIcon'
import { Navbar } from './components/Navbar'
import { SectionHeading } from './components/SectionHeading'
import { FailureField } from './components/FailureField'
import { Incidents } from './components/Incidents'
import { CaseStudies } from './components/CaseStudies'
import { Process } from './components/Process'
import { SeamFinder } from './components/SeamFinder'
import { InstallMatrix } from './components/InstallMatrix'
import { TextRise } from './components/smoothui/TextRise'
import { FAILURES, TEAMS, TECHNIQUES } from './map'
import { ATLAS_URL, CRAFT_URL, LAWS, REPO_URL, SKILLS, page } from './data'

const outline = 'inline-flex min-h-12 items-center gap-2 rounded-md border border-border px-5 text-base font-medium transition-colors hover:bg-secondary'
const link = 'text-primary underline underline-offset-4'

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return <section id={id} className="border-b border-border py-16 sm:py-24"><div className="container">{children}</div></section>
}

export default function App() {
  const [have, setHave] = useState<ReadonlySet<string>>(new Set(TEAMS[0].have))

  return (
    <div id="top" className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="relative isolate border-b border-border">
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="container grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 lg:py-16">
            <div className="lg:pt-16">
              <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.2rem]">
                <TextRise text="All green." /><br /><TextRise text="What got past you?" delay={0.35} />
              </h1>
              <p className="mt-5 font-display text-xl font-medium text-primary">Senior test-engineer guardrails for people and AI agents.</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                craft-test starts from a map: {FAILURES.length} ways software fails, {TECHNIQUES.length} ways to look, and what each one can and cannot see.
                Behind it are fourteen skills that teach your agent, or your team, to test with that in mind.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#install" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  Install <ArrowRight className="h-4 w-4" />
                </a>
                <a href={ATLAS_URL} className={outline}>Open the full atlas</a>
              </div>
            </div>
            <FailureField have={have} setHave={setHave} />
          </div>
        </section>

        <Section id="incidents">
          <SectionHeading title="Would your tests have seen it?">
            Four failures with public reports, judged against the suite you picked above. Change it and these answers change too.
          </SectionHeading>
          <Incidents have={have} />
        </Section>

        <Section id="examples">
          <SectionHeading title="Six tests that pass and shouldn't">
            On the left, a green check that proves little. On the right, what a senior tester would write.
          </SectionHeading>
          <CaseStudies />
        </Section>

        <Section id="laws">
          <SectionHeading title="Six laws, one page, always on" />
          <ol className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {LAWS.map((l) => (
              <li key={l.id}>
                <h3 className="font-display text-xl font-bold leading-snug">{l.law}</h3>
                <p className="mt-2 text-muted-foreground">Broken when: {l.broken}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="how">
          <SectionHeading title="Eight steps that come back to the start">
            Most testing fails at a hand-off, not inside a step. So every step owes the next one something definite.
          </SectionHeading>
          <Process />
        </Section>

        <Section id="seams">
          <SectionHeading title="Every part passes. The product fails. Where?">
            Operadic testing checks each part, each seam, each stand-in and the whole. Ordinary tests often notice a break; this tells you where it is.
          </SectionHeading>
          <SeamFinder />
          <p className="mt-8 text-sm text-muted-foreground">
            These are results from the runnable example. <a className={link} href={page('skills-operadic-testing')}>Read the skill</a>
          </p>
        </Section>

        <Section id="skills">
          <SectionHeading title="Fourteen skills and a router">
            Each one opens into playbooks, then the evidence, then the source. An agent loads only the layer it needs.
          </SectionHeading>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <li key={s.name} className="border-t border-border">
                <a href={page(`skills-${s.name}`)} className="group grid h-full grid-cols-[2.25rem_minmax(0,1fr)] py-5">
                  <s.icon className="mt-0.5 h-5 w-5 text-primary" aria-hidden />
                  <div>
                    <h3 className="font-semibold group-hover:text-primary">{s.name}</h3>
                    <p className="mt-1 text-[0.95rem] text-muted-foreground">{s.blurb}</p>
                    <p className="mt-1 text-[0.95rem]">Catches {s.catches}.</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="evidence">
          <SectionHeading title="We tested it. Here is what we found.">
            A testing tool that hides its own results would be a strange thing to trust.
          </SectionHeading>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            <div><dt className="font-display text-xl font-bold">Does it help a reviewer find more? Not in our trial.</dt>
              <dd className="mt-2 text-muted-foreground">Eight AI reviewers, 16 planted defects. Without the plugin they found 15.5 on average, with it 15.75. The task was too easy to tell. <a className={link} href={page('evals-readme')}>Full results</a></dd></div>
            <div><dt className="font-display text-xl font-bold">Is the map complete? 222 of 231 outside headings are on it.</dt>
              <dd className="mt-2 text-muted-foreground">Taken from ISTQB, SWEBOK, ISO 25010, HTSM and OWASP. The other nine are left out with a reason. That shows breadth, not depth.</dd></div>
            <div><dt className="font-display text-xl font-bold">Are the tests any good? 35 of 35 planted bugs caught.</dt>
              <dd className="mt-2 text-muted-foreground">We break our own checker on purpose and expect its tests to notice. Run it yourself: npm run mutate.</dd></div>
            <div><dt className="font-display text-xl font-bold">Who reviewed the map? No human tester yet.</dt>
              <dd className="mt-2 text-muted-foreground">What sees what is judgement, written with AI and checked for consistency by a script. Do you test for a living? <a className={link} href="/review/index.html">Tell us where we are wrong</a>.</dd></div>
          </dl>
        </Section>

        <Section id="install">
          <SectionHeading title="Install it where your team works" />
          <InstallMatrix />
        </Section>
      </main>

      <footer className="py-12">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-lg text-muted-foreground">
            craft-test is MIT licensed and built by <a className={link} href="https://cetiai.co">CETI</a>, Center for Educational Technology Innovations.
            Its sibling <a className={link} href={CRAFT_URL}>craft</a> guards how code is written.
          </p>
          <a href={REPO_URL} className={outline}><GithubIcon className="h-4 w-4" /> manutej/craft-test</a>
        </div>
      </footer>
    </div>
  )
}
