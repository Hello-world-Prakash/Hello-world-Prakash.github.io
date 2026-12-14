
const stopWords = new Set(['a', 'an', 'at', 'by', 'does', 'for', 'is', 'it', 'our', 'the', 'what', 'within'])

function words(text) {
  return new Set((text.toLowerCase().match(/[a-z]+/g) ?? []).filter(word => !stopWords.has(word)))
}

function assess(document, scenario) {
  if (document.scope !== scenario.scope) return { accepted: false, reason: `Wrong scope: this source applies to ${document.scope}, not ${scenario.scope}.` }
  if (document.from > scenario.asOf || (document.until && scenario.asOf >= document.until)) {
    return { accepted: false, reason: 'Not in effect on the question date.' }
  }
  if (document.topic !== scenario.topic) return { accepted: false, reason: 'Related topic, but it does not answer this question.' }
  if (!document.answer) return { accepted: false, reason: 'Correct topic, but the excerpt does not state the requested detail.' }
  return { accepted: true, reason: 'In effect on the question date, applies to this location, and directly answers the question.' }
}

export function compareEvidence(scenario) {
  const queryWords = words(scenario.question)
  const sources = scenario.documents.map(document => {
    const sourceWords = words(document.title + ' ' + document.excerpt)
    const matched = [...queryWords].filter(word => sourceWords.has(word))
    return { ...document, matched, ...assess(document, scenario) }
  }).sort((a, b) => b.matched.length - a.matched.length || a.id.localeCompare(b.id))
  const keyword = sources.find(source => source.matched.length > 0) ?? null
  const grounded = sources.find(source => source.accepted) ?? null
  return { sources, keyword, grounded }
}
