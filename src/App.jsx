import { useEffect } from 'react'
import './App.css'
import CaseStudies from './components/CaseStudies'
import ChapterSection from './components/ChapterSection'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Journey from './components/Journey'
import PortalIntro from './components/PortalIntro'
import Reveal from './components/Reveal'
import { CAPABILITIES, CERTIFICATIONS, CHAPTERS } from './data/content'

function App() {
  useEffect(() => {
    let frameId
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight
      const progress = available > 0 ? window.scrollY / available : 0
      document.documentElement.style.setProperty('--page-progress', `${progress * 100}%`)
      frameId = undefined
    }
    const queueUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', queueUpdate, { passive: true })
    window.addEventListener('resize', queueUpdate)
    return () => {
      window.removeEventListener('scroll', queueUpdate)
      window.removeEventListener('resize', queueUpdate)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <>
      <PortalIntro />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="page-progress" aria-hidden="true" />
      <Hero />

      <main id="main-content">
        <section id="intro" className="manifesto section-pad">
          <div className="shell manifesto__grid">
            <Reveal>
              <p className="eyebrow"><span>Dharma</span> · My approach</p>
              <p className="manifesto__statement">
                The best AI systems are not defined by spectacle. They are defined by the
                <em> clarity, care, and engineering discipline</em> behind every answer.
              </p>
            </Reveal>
            <Reveal className="manifesto__aside" delay={100}>
              <span className="manifesto__years">5</span>
              <p>years building AI, cloud, backend, and full-stack applications</p>
            </Reveal>
          </div>
        </section>

        <section id="expertise" className="chapters" aria-label="Areas of expertise">
          <div className="shell chapters__intro">
            <Reveal className="section-heading section-heading--split">
              <div>
                <p className="eyebrow"><span>Five chapters</span> · One practice</p>
                <h2>Where ancient symbols meet<br /><em>modern engineering.</em></h2>
              </div>
              <p>
                Each chapter represents a principle in how I design, build, and operate
                intelligent products.
              </p>
            </Reveal>
          </div>
          {CHAPTERS.map((chapter) => (
            <ChapterSection key={chapter.id} chapter={chapter} />
          ))}
        </section>

        <section className="capabilities section-pad" aria-labelledby="capabilities-title">
          <div className="shell">
            <Reveal className="section-heading">
              <p className="eyebrow"><span>Shilpa</span> · Technical practice</p>
              <h2 id="capabilities-title">A full-stack view of AI.</h2>
            </Reveal>
            <div className="capability-grid">
              {CAPABILITIES.map((item, index) => (
                <Reveal key={item.title} className="capability-card" delay={index * 55}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CaseStudies />
        <Journey />

        <section id="education" className="education section-pad">
          <div className="shell education__grid">
            <Reveal className="education__degree">
              <p className="eyebrow"><span>Adhyayana</span> · Education</p>
              <h2>Always learning.<br /><em>Always applying.</em></h2>
              <div className="degree-card">
                <p>Master of Science</p>
                <h3>Computer Science</h3>
                <p>University of Bridgeport</p>
                <span>January 2024 — December 2025</span>
              </div>
              <p className="education__coursework">
                Machine Learning · Deep Learning · NLP · Neural Networks &amp; Transformers ·
                Data Mining · Advanced Databases
              </p>
            </Reveal>

            <Reveal className="certifications" delay={100}>
              <p className="certifications__label">Recent certifications</p>
              {CERTIFICATIONS.map((item) => (
                <article key={item.title} className="certification">
                  <span>{item.issuer}</span>
                  <h3>{item.title}</h3>
                  <p>{item.date}</p>
                </article>
              ))}
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App
