const LABELS = ['Biru', 'Jingga']

// Nearest category mean: intentionally small and transparent for teaching.
export function predict(examples, input) {
  return LABELS.map(label => {
    const values = examples.filter(example => example.label === label).map(example => example.value)
    const mean = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null
    return { label, mean, distance: mean === null ? Infinity : Math.abs(input - mean), count: values.length }
  }).sort((a, b) => a.distance - b.distance)[0]
}
