import { FAILURES, INCIDENTS, sight } from '@/map'
import { cn } from '@/lib/utils'

/** Four documented failures, judged against whatever is switched on in the field. */
export function Incidents({ have }: { have: ReadonlySet<string> }) {
  return (
    <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
      {INCIDENTS.map((i) => {
        const seen = i.cameAs.filter((f) => sight(f, have) === 'seen').length
        const all = seen === i.cameAs.length
        return (
          <article key={i.id}>
            <h3 className="font-display text-2xl font-bold">{i.name}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{i.what}</p>
            <p className={cn('mt-3 font-semibold', all ? 'text-teal' : 'text-danger')}>
              {all ? 'The suite above is built to find this.' : seen ? `The suite above looks for ${seen} of its ${i.cameAs.length} causes.` : 'The suite above is not built to find this.'}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{i.cameAs.map((f) => FAILURES.find((x) => x.id === f)?.name).join('. ')}.</p>
          </article>
        )
      })}
    </div>
  )
}
