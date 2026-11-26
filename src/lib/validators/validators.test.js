import test from 'node:test'
import assert from 'node:assert/strict'
import { validateEntry, validateBatch, normalize } from './index.js'

test('valid CIN is decoded', () => {
  const r = validateEntry('U74999GJ2020PTC123456')
  assert.equal(r.valid, true)
  assert.equal(r.kind, 'CIN')
  assert.equal(r.details.listingStatus, 'Unlisted')
  assert.equal(r.details.state, 'Gujarat')
  assert.equal(r.details.year, '2020')
  assert.equal(r.details.companyTypeCode, 'PTC')
})

test('lowercase and extra spaces are normalized', () => {
  assert.equal(normalize('  u74999 gj2020ptc123456\t'), 'U74999GJ2020PTC123456')
  assert.equal(validateEntry('  l12345mh2005plc123456 ').valid, true)
})

test('CIN errors explain the problem', () => {
  assert.match(validateEntry('U74999GJ2020PTC12345').errors[0], /21 characters, but this has 20/)
  assert.match(validateEntry('X74999GJ2020PTC123456').errors[0], /Character 1/)
  assert.match(validateEntry('U74999GJ2O20PTC123456').errors[0], /year/)
  assert.match(validateEntry('U74999GJ2020ABC123456').errors[0], /Unknown company type/)
  assert.match(validateEntry('U74999GJ2999PTC123456').errors[0], /future/)
})

test('unknown state is a warning, not an error', () => {
  const r = validateEntry('U74999ZZ2020PTC123456')
  assert.equal(r.valid, true)
  assert.equal(r.warnings.length, 1)
})

test('listed private company gets a warning', () => {
  assert.equal(validateEntry('L74999GJ2020PTC123456').warnings.length, 1)
})

test('LLPIN validation', () => {
  assert.equal(validateEntry('aab-1234').valid, true)
  assert.equal(validateEntry('AAB-1234').details.entityType, 'Limited Liability Partnership (LLP)')
  const noHyphen = validateEntry('AAB1234')
  assert.equal(noHyphen.valid, true)
  assert.equal(noHyphen.normalized, 'AAB-1234')
  assert.match(validateEntry('AB-1234').errors[0], /3 letters/)
  assert.match(validateEntry('AAB-12345').errors[0], /4 digits/)
  assert.match(validateEntry('A-B-1234').errors[0], /single hyphen/)
})

test('batch: blanks skipped, CRLF/commas split, duplicates flagged', () => {
  const r = validateBatch('AAB-1234\r\n\r\n  \nU74999GJ2020PTC123456, aab-1234')
  assert.equal(r.length, 3)
  assert.match(r[2].warnings[0], /Duplicate of entry #1/)
  assert.equal(validateBatch('   \n ').length, 0)
})

test('valid CIN returns six segments with meanings', () => {
  const { segments } = validateEntry('L12345MH2005PLC123456')
  assert.deepEqual(segments.map((s) => s.value), ['L', '12345', 'MH', '2005', 'PLC', '123456'])
  assert.equal(segments[0].meaning, 'Listed')
  assert.equal(segments[2].meaning, 'Maharashtra')
  assert.equal(segments[4].meaning, 'Public Limited Company')
  assert.ok(segments.every((s) => s.ok))
})

test('invalid CIN of correct length flags only the bad parts', () => {
  const { segments } = validateEntry('U74999GJ2O20ABC123456')
  const bad = segments.filter((s) => !s.ok).map((s) => s.key)
  assert.deepEqual(bad, ['year', 'type'])
})

test('wrong-length CIN has no segments; LLPIN has two', () => {
  assert.equal(validateEntry('U74999GJ2020PTC12345').segments, undefined)
  assert.equal(validateEntry('AAB-1234').segments.length, 2)
  assert.equal(validateEntry('AB-1234').segments[0].ok, false)
})
