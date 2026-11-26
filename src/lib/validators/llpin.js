/**
 * Validates an already-normalized LLPIN (format AAA-1234).
 * Returns `segments` (letters + digits) whenever the value splits into two parts.
 */
export function validateLlpin(value) {
  const errors = []
  const warnings = []

  const parts = value.split('-')
  if (parts.length > 2) {
    return { errors: ['An LLPIN has a single hyphen, like AAA-1234.'], warnings }
  }

  const hasHyphen = parts.length === 2
  const letters = hasHyphen ? parts[0] : value.slice(0, 3)
  const digits = hasHyphen ? parts[1] : value.slice(3)

  const lettersOk = /^[A-Z]{3}$/.test(letters)
  const digitsOk = /^\d{4}$/.test(digits)
  if (!lettersOk) errors.push(`An LLPIN starts with 3 letters, but found "${letters}".`)
  if (!digitsOk) errors.push(`An LLPIN ends with 4 digits, but found "${digits}" (${digits.length} characters).`)

  const segments = [
    { key: 'letters', label: 'Letters', value: letters, ok: lettersOk, meaning: '3-letter prefix', problem: 'Must be 3 letters' },
    { key: 'digits', label: 'Number', value: digits, ok: digitsOk, meaning: '4-digit number', problem: 'Must be 4 digits' },
  ]
  if (errors.length) return { errors, warnings, segments }

  if (!hasHyphen) warnings.push(`Hyphen was missing. Read as ${letters}-${digits}.`)

  return {
    errors,
    warnings,
    segments,
    details: { entityType: 'Limited Liability Partnership (LLP)', normalized: `${letters}-${digits}` },
  }
}
