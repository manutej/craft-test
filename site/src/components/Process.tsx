import { useState } from 'react'
import { STEPS } from '@/data'
import { cn } from '@/lib/utils'

/** Eight numbered steps. Pointing at one lights it in the drawing, and the other way round. */
export function Process() {
  const [on, setOn] = useState(0)
  return (
    <div className="mt-12 grid items-center gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-16">
      <svg viewBox="0 0 320 320" className="mx-auto w-full max-w-[340px]" role="img" aria-label="The eight steps drawn as a circle">
        <circle cx="160" cy="160" r="122" fill="none" stroke="hsl(var(--border))" strokeWidth="2" />
        {STEPS.map((s, i) => {
          const a = (i / STEPS.length) * 2 * Math.PI - Math.PI / 2
          const x = 160 + 122 * Math.cos(a)
          const y = 160 + 122 * Math.sin(a)
          return (
            <g key={s.name} onMouseEnter={() => setOn(i)}>
              <circle cx={x} cy={y} r="27" strokeWidth="2" style={{ transition: 'fill .2s' }}
                fill={i === on ? 'hsl(var(--primary))' : 'hsl(var(--card))'} stroke={i === on ? 'hsl(var(--primary))' : 'hsl(var(--border))'} />
              <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="700"
                fill={i === on ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))'}>{i + 1}</text>
            </g>
          )
        })}
        <text x="160" y="152" textAnchor="middle" fontSize="20" fontWeight="700" fill="hsl(var(--foreground))">{STEPS[on].name}</text>
        <text x="160" y="176" textAnchor="middle" fontSize="13" fill="hsl(var(--muted-foreground))">exploration runs beside it</text>
      </svg>
      <ol>
        {STEPS.map((s, i) => (
          <li key={s.name} tabIndex={0} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
            className={cn('grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-border px-2 py-3 transition-colors sm:grid-cols-[2rem_9rem_minmax(0,1fr)]', i === on && 'bg-secondary')}>
            <span className="font-bold tabular-nums text-primary">{i + 1}</span>
            <span className="font-semibold">{s.name}</span>
            <span className="col-start-2 text-[0.95rem] text-muted-foreground sm:col-start-3">
              Hands on {s.gives}. <span className="text-foreground">{s.law}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
