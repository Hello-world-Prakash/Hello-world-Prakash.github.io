
import { useState } from 'react'
import { SCENARIOS } from '../data/evidenceLab'
import { compareEvidence } from '../utils/evidenceLab'

function EvidenceLab() {
  const [scenarioIndex, setScenarioIndex] = useState(0)
  const [sourceId, setSourceId] = useState(null)
  const scenario = SCENARIOS[scenarioIndex]
  const { sources, keyword, grounded } = compareEvidence(scenario)
  const active = sources.find(source => source.id === sourceId) ?? keyword ?? sources[0]

  return (
    <section id="break-the-answer" className="evidence-lab journal-section" aria-labelledby="evidence-title">
      <div className="wrap">
        <div className="section-intro evidence-lab__intro">
          <div><p className="kicker">Interactive field test</p><h2 id="evidence-title">Break the<br /><em>answer.</em></h2></div>
          <p>A citation can look right and still be wrong. Compare a keyword match with an answer that checks the source’s date, location, and topic.</p>
        </div>
        <div className="evidence-lab__surface">
          <p className="evidence-lab__eyebrow">Choose a failure case</p>
          <div className="evidence-lab__controls" role="group" aria-label="Failure cases">
            {SCENARIOS.map((item, index) => (
              <button type="button" key={item.id} aria-pressed={index === scenarioIndex} onClick={() => { setScenarioIndex(index); setSourceId(null) }}>{item.label}</button>
            ))}
          </div>
          <div className="evidence-lab__question" aria-live="polite">
            <h3>{scenario.question}</h3>
            <p>{scenario.scope} · As of <time dateTime={scenario.asOf}>{scenario.asOf}</time></p>
          </div>
          <div className="evidence-lab__comparison" aria-label="Answer comparison">
            <article className="evidence-lab__answer">
              <h4>Keyword match</h4>
              <p>{keyword?.answer ?? 'No answer from the top match.'}</p>
              {keyword && <button type="button" className="evidence-lab__citation" onClick={() => setSourceId(keyword.id)}>Inspect keyword citation <span aria-hidden="true">↓</span></button>}
            </article>
            <article className="evidence-lab__answer evidence-lab__answer--checked">
              <h4>Evidence checked</h4>
              <p>{grounded?.answer ?? 'I don’t have enough evidence to answer.'}</p>
              {grounded ? <button type="button" className="evidence-lab__citation" onClick={() => setSourceId(grounded.id)}>Inspect accepted citation <span aria-hidden="true">↓</span></button> : <p className="evidence-lab__hint">The available sources do not establish the answer.</p>}
            </article>
          </div>
          <div className="evidence-lab__sources">
            <p className="evidence-lab__eyebrow">Source inspector</p>
            <div className="evidence-lab__controls" role="group" aria-label="Inspect a source">
              {sources.map(source => <button type="button" key={source.id} aria-pressed={active.id === source.id} onClick={() => setSourceId(source.id)}>{source.title}</button>)}
            </div>
            <div className="evidence-lab__source" aria-live="polite" aria-atomic="true">
              <p className="evidence-lab__eyebrow">{active.accepted ? 'Accepted' : 'Rejected'} · {active.title}</p>
              <p>{active.reason}</p>
              <blockquote>{active.excerpt}</blockquote>
              <p className="evidence-lab__hint">{active.scope} · Effective {active.from}{active.until ? ` · Superseded ${active.until}` : ''} · {active.matched.length} keyword matches</p>
            </div>
          </div>
          <p className="evidence-lab__footnote">Fictional handbook excerpts and preset answers. The checks run locally using explicit source tags; this is not a live model or an automatic fact checker.</p>
        </div>
      </div>
    </section>
  )
}

export default EvidenceLab
