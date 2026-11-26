import { useState } from 'react'
import { validateBatch } from './lib/validators'
import { SAMPLE_INPUT } from './lib/sampleData'
import ResultCard from './components/ResultCard'

const FILTERS = [['all', 'All'], ['valid', 'Valid'], ['invalid', 'Invalid']]

export default function App() {
  const [text, setText] = useState('')
  const [results, setResults] = useState(null) // null = not checked yet
  const [filter, setFilter] = useState('all')

  const check = (value = text) => {
    setResults(validateBatch(value))
    setFilter('all')
  }
  const loadSample = () => { setText(SAMPLE_INPUT); check(SAMPLE_INPUT) }
  const clear = () => { setText(''); setResults(null) }

  const validCount = results?.filter((r) => r.valid).length ?? 0
  const invalidCount = (results?.length ?? 0) - validCount
  const visible = results?.filter((r) => filter === 'all' || (filter === 'valid') === r.valid) ?? []
  const counts = { all: results?.length ?? 0, valid: validCount, invalid: invalidCount }

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-white">
        <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
          <h1 className="text-2xl font-semibold text-brand">CIN & LLPIN checker</h1>
          <p className="mt-1 max-w-prose text-muted">
            Paste Indian company CINs and LLP identification numbers, one per line. We check the format and
            decode what the number contains.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
        <section className="rounded-lg border border-line bg-white p-4 sm:p-5">
          <label htmlFor="input" className="font-medium">Numbers to check</label>
          <textarea
            id="input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') check() }}
            rows={7}
            spellCheck={false}
            placeholder={'U74999GJ2020PTC123456\nAAB-1234'}
            className="mt-2 w-full rounded-md border border-line bg-paper p-3 font-mono text-sm focus:border-brand"
          />
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button onClick={() => check()} className="rounded-md bg-brand px-5 py-2 font-medium text-white hover:bg-brand/90">
              Check
            </button>
            <button onClick={loadSample} className="rounded-md border border-line px-4 py-2 hover:bg-paper">
              Try sample data
            </button>
            <button onClick={clear} className="px-2 py-2 text-muted hover:text-ink">Clear</button>
            <span className="hidden text-sm text-muted sm:inline">Ctrl + Enter also works</span>
          </div>
        </section>

        {results && results.length === 0 && (
          <p role="alert" className="rounded-md bg-warn-soft px-4 py-3 text-warn">
            Nothing to check yet. Paste at least one CIN or LLPIN above.
          </p>
        )}

        {results && results.length > 0 && (
          <section aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-lg font-medium">
                {results.length} checked: <span className="text-ok">{validCount} valid</span>,{' '}
                <span className="text-bad">{invalidCount} invalid</span>
              </p>
              <div className="flex gap-1 rounded-md border border-line bg-white p-1" role="group" aria-label="Filter results">
                {FILTERS.map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setFilter(key)}
                    aria-pressed={filter === key}
                    className={`rounded px-3 py-1 text-sm ${filter === key ? 'bg-brand text-white' : 'hover:bg-paper'}`}
                  >
                    {label} ({counts[key]})
                  </button>
                ))}
              </div>
            </div>
            <ul className="mt-4 space-y-3">
              {visible.map((r) => <ResultCard key={r.id} result={r} />)}
            </ul>
            {visible.length === 0 && <p className="mt-4 text-muted">No {filter} entries.</p>}
            <p className="mt-6 text-sm text-muted">
              This checks format only. A valid format doesn't confirm the company or LLP is registered.
            </p>
          </section>
        )}
      </main>
    </div>
  )
}
