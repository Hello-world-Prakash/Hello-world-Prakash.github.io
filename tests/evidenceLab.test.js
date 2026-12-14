
import assert from 'node:assert/strict'
import test from 'node:test'
import { SCENARIOS } from '../src/data/evidenceLab.js'
import { compareEvidence } from '../src/utils/evidenceLab.js'

test('keyword baseline selects the old policy and date checking selects the current one', () => {
  const result = compareEvidence(SCENARIOS[0])
  assert.equal(result.keyword.id, 'dispatch-v1')
  assert.match(result.keyword.reason, /Not in effect/)
  assert.equal(result.grounded.id, 'dispatch-v2')
  assert.match(result.grounded.answer, /4:00 PM/)
})

test('a similar policy for a different location is rejected', () => {
  const result = compareEvidence(SCENARIOS[1])
  assert.equal(result.keyword.id, 'east-loans')
  assert.match(result.keyword.reason, /Wrong scope/)
  assert.equal(result.grounded.id, 'west-loans')
  assert.match(result.grounded.answer, /7 calendar days/)
})

test('abstains when no source directly answers the question', () => {
  const result = compareEvidence(SCENARIOS[2])
  assert.equal(result.keyword.id, 'north-return')
  assert.equal(result.grounded, null)
  assert.match(result.sources.find(s => s.id === 'north-pickup').reason, /does not state/)
})

test('a policy starts on its effective date; the prior end date is exclusive', () => {
  const scenario = SCENARIOS[0]
  assert.equal(compareEvidence({ ...scenario, asOf: '2026-10-31' }).grounded.id, 'dispatch-v1')
  assert.equal(compareEvidence({ ...scenario, asOf: '2026-11-01' }).grounded.id, 'dispatch-v2')
})
