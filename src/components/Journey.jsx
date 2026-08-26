import { EXPERIENCE } from '../data/content'
import Reveal from './Reveal'

function Journey() {
  return (
    <section id="journey" className="journey section-pad">
      <div className="journey__art" aria-hidden="true" />
      <div className="journey__veil" aria-hidden="true" />
      <div className="shell journey__inner">
        <Reveal className="section-heading journey__heading">
          <p className="eyebrow"><span>Yatra</span> · Experience</p>
          <h2>A path shaped by<br /><em>building.</em></h2>
        </Reveal>

        <div className="timeline">
          {EXPERIENCE.map((item, index) => (
            <Reveal key={`${item.company}-${item.period}`} className="timeline__item" delay={index * 70}>
              <div className="timeline__marker" aria-hidden="true"><span /></div>
              <p className="timeline__period">{item.period}</p>
              <div className="timeline__role">
                <h3>{item.role}</h3>
                <p>{item.company} · {item.location}</p>
              </div>
              <p className="timeline__detail">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Journey
