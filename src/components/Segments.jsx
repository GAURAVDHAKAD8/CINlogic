import { SEGMENT_STYLES } from './segmentStyles'

/** Shows each part of a CIN/LLPIN as a coloured chip with its meaning underneath. */
export default function Segments({ segments, fullValue }) {
  const cols = segments.length > 2 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : 'grid-cols-2 sm:max-w-sm'
  return (
    <ul className={`grid gap-3 ${cols}`} aria-label={`${fullValue}, split into parts`}>
      {segments.map((s) => {
        const style = SEGMENT_STYLES[s.key]
        return (
          <li key={s.key} className="min-w-0">
            <div
              className={`break-all rounded-md px-2 py-2 text-center font-mono text-lg font-medium ${
                s.ok ? style.chip : 'bg-bad-soft text-bad ring-1 ring-bad/50'
              }`}
            >
              {s.value || '–'}
            </div>
            <p className="mt-1.5 text-xs text-muted">{s.label}</p>
            <p className={`text-sm font-medium ${s.ok ? style.text : 'text-bad'}`}>
              {s.ok ? s.meaning : s.problem}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
