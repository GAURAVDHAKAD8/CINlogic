import { validateCin } from './cin.js'
import { validateLlpin } from './llpin.js'

/** Trim, drop invisible characters and inner spaces, uppercase. */
export function normalize(raw) {
  return raw.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/\s+/g, '').toUpperCase()
}

/** LLPINs are short (AAA-1234); anything longer without a hyphen is treated as a CIN. */
export function detectKind(value) {
  return value.includes('-') || value.length <= 8 ? 'LLPIN' : 'CIN'
}

/** Splits pasted text into entries. Separators: new lines, commas, semicolons. Blanks are skipped. */
export function parseEntries(text) {
  return text.split(/[\r\n,;]+/).filter((s) => s.trim() !== '')
}

export function validateEntry(raw) {
  const normalized = normalize(raw)
  const kind = detectKind(normalized)
  const result = kind === 'CIN' ? validateCin(normalized) : validateLlpin(normalized)
  const shown = result.details?.normalized ?? normalized
  return { input: raw.trim(), normalized: shown, kind, valid: result.errors.length === 0, ...result }
}

export function validateBatch(text) {
  const seen = new Map()
  return parseEntries(text).map((raw, i) => {
    const entry = { id: i + 1, ...validateEntry(raw) }
    if (seen.has(entry.normalized)) {
      entry.warnings = [...entry.warnings, `Duplicate of entry #${seen.get(entry.normalized)}.`]
    } else {
      seen.set(entry.normalized, entry.id)
    }
    return entry
  })
}
