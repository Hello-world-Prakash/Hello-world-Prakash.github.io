import { CASE_STUDIES } from '../data/content'
import Reveal from './Reveal'

function WorkScrolls() {
  return (
    <section id="case-studies" className="work-notes journal-section" aria-labelledby="notes-title">
      <div className="wrap">
        <Reveal className="section-intro"><div><p className="kicker">The field notes</p><h2 id="notes-title">Work with<br /><em>real-world context.</em></h2></div><p>Experience from enterprise teams, with related public projects you can inspect.</p></Reveal>
        <div className="work-notes__grid">
          {CASE_STUDIES.map(study => (
            <Reveal key={study.number} className="work-scroll">
              <article>
                <details>
                  <summary><span className="work-scroll__number">{study.number}</span><span><small>{study.category}</small><strong>{study.title}</strong></span><span className="work-scroll__plus" aria-hidden="true">+</span></summary>
                  <div className="work-scroll__body">
                    <p className="paper-label">The context</p><p>{study.summary}</p>
                    <p className="paper-label">My contribution</p><p>{study.contribution}</p>
                    <ul className="paper-tags">{study.stack.map(item => <li key={item}>{item}</li>)}</ul>
                    <p className="work-scroll__confidential">Employer work is summarized without confidential data or code.</p>
                  </div>
                </details>
                <div className="work-scroll__sources">
                  <p className="paper-label">Related public projects</p>
                  {study.repositories.map(repo => <a key={repo.url} href={repo.url} target="_blank" rel="noreferrer"><span><strong>{repo.name}</strong><small>{repo.description}</small></span><span aria-hidden="true">↗</span></a>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
export default WorkScrolls
