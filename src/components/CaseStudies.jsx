import { useState } from 'react'
import { CASE_STUDIES } from '../data/content'
import Reveal from './Reveal'

function CaseStudies() {
  const [openStudy, setOpenStudy] = useState(null)

  const toggleStudy = (index) => {
    setOpenStudy((current) => (current === index ? null : index))
  }

  return (
    <section id="work" className="work-section section-pad">
      <div className="shell">
        <Reveal className="section-heading section-heading--split">
          <div>
            <p className="eyebrow"><span>Karya</span> · Selected work</p>
            <h2>Engineering work,<br /><em>made tangible.</em></h2>
          </div>
          <p>
            Select a project to unroll its engineering story. Employer and client details remain
            appropriately confidential.
          </p>
        </Reveal>

        <div className="case-grid">
          {CASE_STUDIES.map((study, index) => {
            const isOpen = openStudy === index
            const panelId = `project-scroll-${index + 1}`

            return (
              <Reveal
                key={study.title}
                className={`case-scroll ${isOpen ? 'is-open' : ''}`}
                delay={index * 80}
              >
                <article>
                  <button
                    className="case-scroll__trigger"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleStudy(index)}
                  >
                    <span className="case-scroll__number">{study.number}</span>
                    <span className="case-scroll__title">
                      <span>{study.category}</span>
                      <strong>{study.title}</strong>
                    </span>
                    <span className="case-scroll__action" aria-hidden="true">
                      <span>{isOpen ? 'Roll up' : 'Unroll'}</span>
                      <i />
                    </span>
                  </button>

                  <div id={panelId} className="case-scroll__reveal" aria-hidden={!isOpen}>
                    <div className="case-scroll__reveal-inner">
                      <div className="case-scroll__body" data-number={study.number}>
                        <div>
                          <p className="case-scroll__label">The challenge</p>
                          <p className="case-scroll__summary">{study.summary}</p>
                        </div>
                        <div>
                          <p className="case-scroll__label">My contribution</p>
                          <p className="case-scroll__contribution">{study.contribution}</p>
                        </div>
                        <ul className="case-scroll__stack" aria-label={`${study.title} technology stack`}>
                          {study.stack.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                        {study.repositories?.length > 0 && (
                          <div className="case-scroll__repositories">
                            <p className="case-scroll__label">Related public projects</p>
                            <div className="case-scroll__repository-grid">
                              {study.repositories.map((repository) => (
                                <a
                                  key={repository.url}
                                  className="case-scroll__repository"
                                  href={repository.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  aria-label={`${repository.name} GitHub repository (opens in a new tab)`}
                                >
                                  <span>
                                    <strong>{repository.name}</strong>
                                    <small>{repository.description}</small>
                                  </span>
                                  <i aria-hidden="true">↗</i>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default CaseStudies
