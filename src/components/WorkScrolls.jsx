import { CASE_STUDIES } from '../data/content'
import Reveal from './Reveal'

function WorkScrolls() {
  return (
    <section id="case-studies" className="fieldbook journal-section" aria-labelledby="notes-title">
      <div className="wrap">
        <Reveal className="section-intro fieldbook__intro">
          <div><p className="kicker">The Engineering Fieldbook</p><h2 id="notes-title">From problem<br /><em>to proof.</em></h2></div>
          <p>What I worked on, the decisions I made, and what you can inspect. The public demos are separate from employer and client work.</p>
        </Reveal>
        <div className="fieldbook__grid">
          {CASE_STUDIES.map(study => (
            <article key={study.number} className="fieldbook-card" aria-labelledby={`fieldbook-${study.number}`}>
              <div className="fieldbook-card__index"><span>{study.category}</span><span aria-hidden="true">{study.number}</span></div>
              <h3 id={`fieldbook-${study.number}`}>{study.title}</h3>
              <dl className="fieldbook-card__steps">
                <div><dt>Problem</dt><dd>{study.summary}</dd></div>
                <div><dt>What I built</dt><dd>{study.contribution}</dd></div>
                <div><dt>What you can inspect</dt><dd>{study.evidence}</dd></div>
              </dl>
              <ul className="fieldbook-card__tags" aria-label="Technologies">{study.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
              <div className="fieldbook-card__links">
                {study.repositories.map(repo => <a key={repo.url} href={repo.url}>{repo.name} <span aria-hidden="true">↗</span></a>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorkScrolls
