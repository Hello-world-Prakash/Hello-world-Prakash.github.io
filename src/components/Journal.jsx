import { useEffect } from 'react'
import NavigationHero from './NavigationHero'
import PortalIntro from './PortalIntro'
import FeaturedProject from './FeaturedProject'
import EvidenceLab from './EvidenceLab'
import WorkScrolls from './WorkScrolls'
import CraftGallery from './CraftGallery'
import Reveal from './Reveal'
import { PROFILE, EXPERIENCE, CERTIFICATIONS } from '../data/content'

function Journal() {
  useEffect(() => {
    let frame
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const available = document.documentElement.scrollHeight - innerHeight
        document.documentElement.style.setProperty('--page-progress', (available > 0 ? scrollY / available * 100 : 0) + '%')
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); resize.disconnect(); cancelAnimationFrame(frame) }
  }, [])
  return (
    <>
      <PortalIntro />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="page-progress" aria-hidden="true" />
      <NavigationHero />
      <main id="main-content">
        <section className="colophon wrap" aria-label="At a glance">
          <div><span>Currently</span><p>{EXPERIENCE[0].role} <strong>@ {EXPERIENCE[0].company}</strong></p></div>
          <div><span>My focus</span><p>Grounded AI. Reliable systems.</p></div>
          <a href="/resume.html" target="_blank" rel="noreferrer"><span>The essentials</span><p>View my résumé <i aria-hidden="true">↗</i></p></a>
        </section>
        <FeaturedProject />
        <EvidenceLab />
        <WorkScrolls />
        <section id="intro" className="journal-belief wrap">
          <p className="kicker">Dharma / A working principle</p>
          <Reveal><p>Build with <em>purpose.</em><br />Make the reasoning <em>visible.</em><br />Leave the system <em>better.</em></p></Reveal>
          <span>THE PRINCIPLE BEHIND THE PRACTICE</span>
        </section>
        <CraftGallery />
        <section id="journey" className="journal-journey journal-section" aria-labelledby="journey-title">
          <div className="journal-journey__art" aria-hidden="true" />
          <div className="wrap journal-journey__grid">
            <Reveal className="journal-journey__intro"><p className="kicker">03 / Yatra <span>The journey</span></p><h2 id="journey-title">A path shaped<br /><em>by building.</em></h2><p>From Python services and cloud infrastructure to grounded generative AI.</p><a className="text-link" href="/resume.html" target="_blank" rel="noreferrer">Read the résumé <span aria-hidden="true">↗</span></a></Reveal>
            <div className="career-timeline">{EXPERIENCE.map((item, index) => <Reveal className="career-step" key={item.company}><span className="career-step__dot" aria-hidden="true" /><p className="career-step__period">{item.period}{index === 0 && <span>Current chapter</span>}</p><h3>{item.role}</h3><p className="career-step__company">{item.company}{item.location && <span> · {item.location}</span>}</p><p className="career-step__detail">{item.detail}</p></Reveal>)}</div>
          </div>
        </section>
        <section id="education" className="journal-education journal-section">
          <div className="wrap">
            <Reveal className="section-intro"><div><p className="kicker">04 / Adhyayana <span>Continuing the work</span></p><h2>Always learning.<br /><em>Always applying.</em></h2></div><a className="text-link" href="/resume.html" target="_blank" rel="noreferrer">View all credentials <span aria-hidden="true">↗</span></a></Reveal>
            <div className="credentials-grid">
              <Reveal className="degree-folio"><span className="degree-folio__number" aria-hidden="true">M.S.</span><p className="kicker">Master of Science</p><h3>Computer Science</h3><p>University of Bridgeport</p><span>January 2024 — December 2025</span><p className="degree-folio__courses">Machine learning · Deep learning · NLP · Neural networks & transformers · Data mining · Advanced databases</p></Reveal>
              <div className="certificate-list">{CERTIFICATIONS.map(item => <article key={item.title}><p>{item.issuer}<span>{item.date}</span></p><h3>{item.title}</h3></article>)}</div>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact" className="journal-contact">
        <div className="wrap">
          <p className="kicker">05 / Samvada <span>A conversation</span></p>
          <h2>The next chapter<br /><em>could be ours.</em></h2>
          <p>Have a thoughtful problem, an ambitious team,<br className="desktop-break" /> or an idea that deserves to be built?</p>
          <a className="journal-contact__email" href={'mailto:' + PROFILE.email}>{PROFILE.email}<span aria-hidden="true">↗</span></a>
          <div className="journal-contact__links"><a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://github.com/Hello-world-Prakash" target="_blank" rel="noreferrer">GitHub ↗</a><a href="/resume.html" target="_blank" rel="noreferrer">Résumé ↗</a></div>
          <div className="journal-contact__bottom"><a className="folio-brand" href="#home"><span className="folio-mark" aria-hidden="true">PR</span><span>Prakash Reddy<small>AI ENGINEER</small></span></a><p>Purpose in thought. Care in execution.<br /><span>© {new Date().getFullYear()} Prakash Reddy</span></p><a href="#home">Back to the beginning <span aria-hidden="true">↑</span></a></div>
        </div>
      </footer>
    </>
  )
}
export default Journal
