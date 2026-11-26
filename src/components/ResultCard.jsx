import Segments from './Segments'

export default function ResultCard({ result }) {
  const { id, input, normalized, kind, valid, details, errors, warnings, segments } = result

  return (
    <li className={`rounded-lg border bg-white p-4 sm:p-5 ${valid ? 'border-line' : 'border-bad/40'}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm text-muted">#{id} · {kind}</p>
          {/* With parts shown below, the plain value stays available to screen readers only. */}
          <p className={segments ? 'sr-only' : 'break-all font-mono text-base font-medium'}>{normalized}</p>
          {input !== normalized && <p className="break-all text-sm text-muted">Entered as: {input}</p>}
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-sm font-medium ${valid ? 'bg-ok-soft text-ok' : 'bg-bad-soft text-bad'}`}
        >
          {valid ? 'Valid format' : 'Invalid'}
        </span>
      </div>

      {segments && <div className="mt-4"><Segments segments={segments} fullValue={normalized} /></div>}

      {!valid && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-bad">
          {errors.map((e) => <li key={e}>{e}</li>)}
        </ul>
      )}

      {valid && kind === 'LLPIN' && (
        <p className="mt-4 text-sm text-muted">
          <span className="font-medium text-ink">{details.entityType}.</span> An LLPIN doesn't encode a
          state, year or listing status.
        </p>
      )}

      {warnings.length > 0 && (
        <ul className="mt-3 space-y-1 rounded-md bg-warn-soft px-3 py-2 text-sm text-warn">
          {warnings.map((w) => <li key={w}>{w}</li>)}
        </ul>
      )}
    </li>
  )
}
