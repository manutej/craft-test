import { useState } from 'react'
import { FAULTS } from '@/data'
import { cn } from '@/lib/utils'

const PARTS = [
  { id: 'pricing', x: 40, y: 50 },
  { id: 'checkout', x: 235, y: 110 },
  { id: 'payments', x: 430, y: 50 },
  { id: 'inventory', x: 430, y: 170 },
]
const BAD = 'hsl(var(--danger))'
const LINE = 'hsl(var(--muted-foreground))'

/** Break an order service four ways and see where the plan points. Results are the example's real output. */
export function SeamFinder() {
  const [i, setI] = useState(1)
  const f = FAULTS[i]
  return (
    <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 610 270" className="w-full" role="img" aria-label={`Order service. ${f.says}`}>
        <rect x="8" y="8" width="594" height="254" rx="14" fill="none" strokeWidth={f.lit === 'whole' ? 4 : 2} stroke={f.lit === 'whole' ? BAD : 'hsl(var(--border))'} />
        <text x="26" y="244" fontSize="17" fill={LINE}>orders</text>
        <g strokeWidth="3" stroke={LINE}>
          <path d="M170 75 L235 125" /><path d="M365 145 L430 195" />
          <path d="M365 125 L430 75" stroke={f.lit === 'seam' ? BAD : LINE} strokeWidth={f.lit === 'seam' ? 7 : 3} />
        </g>
        {PARTS.map((p) => (
          <g key={p.id}>
            <rect x={p.x} y={p.y} width="130" height="50" rx="8" strokeWidth="2" fill={f.lit === p.id ? BAD : 'hsl(var(--card))'}
              stroke={f.lit === p.id ? BAD : LINE} strokeDasharray={p.id === 'inventory' ? '6 5' : undefined} />
            <text x={p.x + 65} y={p.y + 26} textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="600"
              fill={f.lit === p.id ? 'hsl(var(--background))' : 'hsl(var(--foreground))'}>{p.id}</text>
          </g>
        ))}
        <text x="495" y="240" textAnchor="middle" fontSize="15" fill={LINE}>a fake in the tests</text>
      </svg>
      <div>
        <div className="flex flex-wrap gap-2">
          {FAULTS.map((x, n) => (
            <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}
              className={cn('min-h-10 rounded-full border px-4 text-sm transition-colors', n === i ? 'border-danger/70 bg-danger/10 text-foreground' : 'border-border text-muted-foreground hover:text-foreground')}>
              {x.label}
            </button>
          ))}
        </div>
        <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2" aria-live="polite">
          <dt className="text-muted-foreground">Unit tests</dt><dd className={f.units ? 'text-danger' : 'text-teal'}>{f.units ? 'red' : 'green'}</dd>
          <dt className="text-muted-foreground">One end-to-end test</dt><dd className={f.e2e ? 'text-danger' : 'text-teal'}>{f.e2e ? 'red' : 'green'}</dd>
          <dt className="text-muted-foreground">The plan points at</dt><dd className="break-all font-mono text-sm leading-6">{f.at}</dd>
        </dl>
        <p className="mt-4 text-lg leading-snug">{f.says}</p>
      </div>
    </div>
  )
}
