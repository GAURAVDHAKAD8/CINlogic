import { COMPANY_TYPES, STATES, MIN_YEAR } from './constants.js'

export const CIN_LENGTH = 21

const SEGMENTS = [
  ['status', 'Listing status'],
  ['industry', 'Industry code'],
  ['state', 'State'],
  ['year', 'Year'],
  ['type', 'Company type'],
  ['reg', 'Registration no.'],
]

/**
 * Validates an already-normalized (uppercase, no spaces) CIN.
 * For 21-character input it also returns `segments`: the six parts with a
 * meaning (or a short `problem` when that part is wrong) for the UI to show.
 */
export function validateCin(cin, currentYear = new Date().getFullYear()) {
  const errors = []
  const warnings = []

  if (cin.length !== CIN_LENGTH) {
    return { errors: [`A CIN has 21 characters, but this has ${cin.length}.`], warnings }
  }

  const f = {
    status: cin[0],
    industry: cin.slice(1, 6),
    state: cin.slice(6, 8),
    year: cin.slice(8, 12),
    type: cin.slice(12, 15),
    reg: cin.slice(15),
  }
  const problems = {} // key -> short problem text shown under the part
  const fail = (key, short, message) => { problems[key] = short; errors.push(message) }

  if (!/^[LU]$/.test(f.status))
    fail('status', 'Must be L or U', `Character 1 must be L (listed) or U (unlisted), but found "${f.status}".`)
  if (!/^\d{5}$/.test(f.industry))
    fail('industry', 'Must be 5 digits', `Characters 2–6 (industry code) must be 5 digits, but found "${f.industry}".`)
  if (!/^[A-Z]{2}$/.test(f.state))
    fail('state', 'Must be 2 letters', `Characters 7–8 (state code) must be 2 letters, but found "${f.state}".`)

  if (!/^\d{4}$/.test(f.year)) {
    fail('year', 'Must be 4 digits', `Characters 9–12 (incorporation year) must be 4 digits, but found "${f.year}".`)
  } else if (+f.year > currentYear) {
    fail('year', 'Year is in the future', `Incorporation year ${f.year} is in the future.`)
  } else if (+f.year < MIN_YEAR) {
    fail('year', `Before ${MIN_YEAR}`, `Incorporation year ${f.year} is before ${MIN_YEAR}.`)
  }

  if (!/^[A-Z]{3}$/.test(f.type)) {
    fail('type', 'Must be 3 letters', `Characters 13–15 (company type) must be 3 letters, but found "${f.type}".`)
  } else if (!COMPANY_TYPES[f.type]) {
    fail('type', 'Unknown type', `Unknown company type "${f.type}". Expected one of: ${Object.keys(COMPANY_TYPES).join(', ')}.`)
  }

  if (!/^\d{6}$/.test(f.reg))
    fail('reg', 'Must be 6 digits', `Characters 16–21 (registration number) must be 6 digits, but found "${f.reg}".`)

  const meanings = {
    status: f.status === 'L' ? 'Listed' : 'Unlisted',
    industry: 'Business activity code',
    state: STATES[f.state] ?? 'State code not recognised',
    year: `Incorporated in ${f.year}`,
    type: COMPANY_TYPES[f.type],
    reg: 'Assigned by the ROC',
  }
  const segments = SEGMENTS.map(([key, label]) => ({
    key,
    label,
    value: f[key],
    ok: !(key in problems),
    meaning: meanings[key],
    problem: problems[key],
  }))

  if (errors.length) return { errors, warnings, segments }

  if (!STATES[f.state]) warnings.push(`State code "${f.state}" isn't in our list, so the state couldn't be named.`)
  if (f.status === 'L' && (f.type === 'PTC' || f.type === 'OPC'))
    warnings.push('Listed (L) with a private company type looks unusual. Check the number.')

  return {
    errors,
    warnings,
    segments,
    details: {
      entityType: 'Company',
      listingStatus: meanings.status,
      industryCode: f.industry,
      state: STATES[f.state] ?? `Unknown (${f.state})`,
      stateCode: f.state,
      year: f.year,
      companyType: COMPANY_TYPES[f.type],
      companyTypeCode: f.type,
      registrationNumber: f.reg,
    },
  }
}
