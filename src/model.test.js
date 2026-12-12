import test from 'node:test'
import assert from 'node:assert/strict'
import { predict } from './model.js'

const samples = [
  { label: 'Biru', value: 18 }, { label: 'Biru', value: 25 }, { label: 'Biru', value: 34 },
  { label: 'Jingga', value: 66 }, { label: 'Jingga', value: 77 }, { label: 'Jingga', value: 85 },
]

test('classifies an input near the blue training examples', () => {
  assert.equal(predict(samples, 30).label, 'Biru')
})

test('classifies an input near the orange training examples', () => {
  assert.equal(predict(samples, 82).label, 'Jingga')
})

test('uses the first listed class for an exact distance tie', () => {
  assert.equal(predict([{ label: 'Biru', value: 10 }, { label: 'Jingga', value: 90 }], 50).label, 'Biru')
})

test('marks an empty category as infinitely far away', () => {
  const result = predict([{ label: 'Biru', value: 20 }], 70)
  assert.equal(result.label, 'Biru')
  assert.equal(result.count, 1)
})
