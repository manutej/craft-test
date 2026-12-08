import { useState } from 'react'
import { CASES, page } from '@/data'
import { CodeBlock } from './CodeBlock'
import { cn } from '@/lib/utils'

export function CaseStudies() {
  const [active, setActive] = useState(0)
  const c = CASES[active]
  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-2">
        {CASES.map((x, i) => (
          <button key={x.id} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={cn('min-h-10 rounded-full border px-4 text-sm transition-colors',
              i === active ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
            {x.label}
          </button>
        ))}
      </div>
      <h3 className="mt-8 font-display text-2xl font-bold">{c.title}</h3>
      <div className="mt-5 grid items-start gap-8 lg:grid-cols-2">
        <div className="min-w-0">
          <CodeBlock sample={{ ...c.before, lang: 'green' }} accent="danger" />
          <p className="mt-3 text-muted-foreground">{c.beforeNote}</p>
        </div>
        <div className="min-w-0">
          <CodeBlock sample={{ ...c.after, lang: 'with craft-test' }} accent="teal" />
          <p className="mt-3 text-muted-foreground">{c.afterNote}</p>
        </div>
      </div>
      <p className="mt-5 text-sm">
        <a className="text-primary underline underline-offset-4" href={page(`skills-${c.skill}`)}>Rule {c.rule}, in {c.skill}</a>
      </p>
    </div>
  )
}
