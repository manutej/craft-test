import { useState } from 'react'
import { Plus } from 'lucide-react'
import { FAILURES, PLACES, TEAMS, bestNext, sight } from '@/map'
import type { Failure, Sight } from '@/map'
import { cn } from '@/lib/utils'

const SAYS: Record<Sight, string> = {
  open: 'gets past this team',
  luck: 'found only with luck',
  seen: 'something they do is built to find it',
}

function tone(f: Failure, s: Sight) {
  if (s === 'seen') return 'bg-teal/75'
  if (s === 'luck') return 'border border-primary bg-primary/15'
  return f.harm === 3 ? 'bg-danger' : f.harm === 2 ? 'bg-danger/60' : 'bg-danger/35'
}

/** The map as a working instrument: pick a team, add a technique, watch cells change. */
export function FailureField({ have, setHave }: { have: ReadonlySet<string>; setHave: (h: Set<string>) => void }) {
  const [shown, setShown] = useState<Failure>(FAILURES.find((f) => f.id === 'meaning') ?? FAILURES[0])
  const count = (s: Sight) => FAILURES.filter((f) => sight(f.id, have) === s).length
  const next = bestNext(have, 3)

  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-2xl shadow-black/20 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {TEAMS.map((t) => {
          const on = t.have.length === have.size && t.have.every((x) => have.has(x))
          return (
            <button key={t.name} type="button" aria-pressed={on} onClick={() => setHave(new Set(t.have))}
              className={cn('min-h-10 rounded-full border px-3.5 text-sm transition-colors',
                on ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:text-foreground')}>
              {t.name}
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex gap-6 sm:gap-9" aria-live="polite">
        {([['open', 'get past you', 'text-danger'], ['luck', 'found with luck', 'text-primary'], ['seen', 'seen', 'text-teal']] as const).map(([s, label, c]) => (
          <div key={s}>
            <div className={cn('font-display text-4xl font-bold tabular-nums sm:text-5xl', c)}>{count(s)}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 space-y-1">
        {PLACES.map(([id, name]) => (
          <div key={id} className="grid grid-cols-[6.6rem_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[11rem_minmax(0,1fr)]">
            <span className="text-[0.8rem] leading-tight text-muted-foreground">{name}</span>
            <div className="grid grid-cols-9 gap-1">
              {FAILURES.filter((f) => f.at === id).sort((a, b) => b.harm - a.harm).map((f) => {
                const s = sight(f.id, have)
                return (
                  <button key={f.id} type="button" aria-label={`${f.name}: ${SAYS[s]}`}
                    onMouseEnter={() => setShown(f)} onFocus={() => setShown(f)} onClick={() => setShown(f)}
                    className={cn('h-7 rounded-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-foreground',
                      tone(f, s), shown.id === f.id && 'ring-2 ring-foreground')} />
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">Red gets past you, and brighter means more harm. Outlined is luck. Teal is seen.</p>
      <p className="mt-3 min-h-12 text-[0.95rem] leading-snug">
        <strong>{shown.name}</strong>
        <span className="text-muted-foreground">: {SAYS[sight(shown.id, have)]}.</span>
      </p>

      <div className="mt-3 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">Best next moves. Press one to add it.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {next.map((t) => (
            <button key={t.id} type="button" onClick={() => setHave(new Set([...have, t.id]))}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-teal/50 px-3 py-1.5 text-left text-sm text-foreground transition-colors hover:bg-teal/10">
              <Plus className="h-4 w-4 shrink-0 text-teal" /> {t.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
