import raw from '../../research/domain.json'

/** The checked map, read from the repository's single source: research/domain.json. */
export interface Failure { id: string; name: string; at: string; harm: 1 | 2 | 3 }
export interface Technique { id: string; name: string; cost: number; sees: string[]; mayMeet: string[]; blindTo: string[] }
export interface Incident { id: string; name: string; what: string; cameAs: string[] }
export type Sight = 'seen' | 'luck' | 'open'

export const PLACES = Object.entries(raw.places as Record<string, string>)
export const FAILURES = (raw.failures as unknown as [string, string, string, 1 | 2 | 3][]).map(
  ([id, name, at, harm]): Failure => ({ id, name, at, harm })
)
export const TECHNIQUES = raw.techniques as unknown as Technique[]
export const INCIDENTS = raw.incidents as unknown as Incident[]

/** Starting points, worded as teams describe themselves. Same sets as the atlas page. */
export const TEAMS: { name: string; have: string[] }[] = [
  { name: 'Unit, mocks, E2E', have: ['unit', 'mocked', 'journeys'] },
  { name: 'AI wrote the tests', have: ['unit', 'mocked', 'static'] },
  { name: 'Solid web team', have: ['static', 'review', 'unit', 'boundaries', 'service', 'journeys', 'component', 'a11yscan', 'secscan', 'smoke', 'monitor', 'kept'] },
]

export function sight(failure: string, have: ReadonlySet<string>): Sight {
  const mine = TECHNIQUES.filter((t) => have.has(t.id))
  if (mine.some((t) => t.sees.includes(failure))) return 'seen'
  return mine.some((t) => t.mayMeet.includes(failure)) ? 'luck' : 'open'
}

/** Harm newly seen for the effort: the same ranking as scripts/atlas.mjs. */
export function bestNext(have: ReadonlySet<string>, count: number): Technique[] {
  const worth = (t: Technique) =>
    FAILURES.filter((f) => t.sees.includes(f.id) && sight(f.id, have) !== 'seen').reduce((n, f) => n + f.harm ** 2, 0) / t.cost
  return TECHNIQUES.filter((t) => !have.has(t.id) && worth(t) > 0)
    .sort((a, b) => worth(b) - worth(a) || a.id.localeCompare(b.id))
    .slice(0, count)
}
