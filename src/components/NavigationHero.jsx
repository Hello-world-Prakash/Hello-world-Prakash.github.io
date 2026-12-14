import { useEffect, useRef, useState } from 'react'
import { PROFILE, EXPERIENCE } from '../data/content'

const NAV_ITEMS = [
  { label: 'Work', href: '#work' },
  { label: 'Craft', href: '#expertise' },
  { label: 'Journey', href: '#journey' },
  { label: 'Credentials', href: '#education' },
]

function NavigationHero() {
  const menuRef = useRef(null)
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const media = window.matchMedia('(min-width: 901px)')
    const closeOnDesktop = () => { if (media.matches) menuRef.current?.close() }
    media.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previous
      media.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])
  return (
    <>
      <nav className={`folio-nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <div className="folio-nav__inner">
          <a className="folio-brand" href="#home" aria-label={`${PROFILE.name}, home`}>
            <span className="folio-mark" aria-hidden="true">PR</span>
            <span>{PROFILE.name}<small>AI ENGINEER</small></span>
          </a>
          <div className="folio-nav__links">
            {NAV_ITEMS.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a className="folio-nav__contact" href="#contact">Let&apos;s talk <span aria-hidden="true">↗</span></a>
          </div>
          <button className="folio-nav__toggle" aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="folio-menu" onClick={() => { menuRef.current.showModal(); setMenuOpen(true) }}><span /><span /></button>
        </div>
      </nav>
      <dialog ref={menuRef} id="folio-menu" className="folio-menu" aria-label="Navigation" onClose={() => setMenuOpen(false)}>
        <div className="folio-menu__top"><span className="folio-brand">Prakash Reddy</span><button onClick={() => menuRef.current.close()} aria-label="Close navigation">×</button></div>
        <p className="kicker">Choose your chapter</p>
        {NAV_ITEMS.map((item, index) => <a key={item.href} href={item.href} onClick={() => menuRef.current.close()}><span>0{index + 1}</span>{item.label}<i aria-hidden="true">↗</i></a>)}
        <a href="#contact" onClick={() => menuRef.current.close()}><span>05</span>Let&apos;s talk<i aria-hidden="true">↗</i></a>
        <p className="folio-menu__note">Generative AI · Systems · Intention</p>
      </dialog>
      <header id="home" className="atlas-hero">
        <div className="atlas-hero__art" aria-hidden="true" /><div className="atlas-hero__wash" aria-hidden="true" />
        <div className="atlas-hero__content wrap">
          <p className="kicker"><span className="fine-line" />{PROFILE.name} · The Engineering Fieldbook</p>
          <h1>Intelligence,<br /><em>with intention.</em></h1>
          <p className="atlas-hero__role">{EXPERIENCE[0].role}</p>
          <p className="atlas-hero__description">I build enterprise AI tools that help people find answers they can verify and keep humans in control of sensitive decisions.</p>
          <div className="atlas-hero__actions">
            <a className="gold-button" href="#work">View projects <span aria-hidden="true">↓</span></a>
            <a className="fieldbook-outline" href="/resume.html">View résumé <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="atlas-hero__annotation"><span>01 / Sankalpa</span><p>Every great journey<br />begins with purpose.</p></div>
        <div className="atlas-hero__bottom wrap"><span>Inspired by the Ramayana.<br /><strong>Built for what comes next.</strong></span><a href="#work">Featured project <span aria-hidden="true">↓</span></a><span className="atlas-hero__folio">THE ENGINEERING FIELDBOOK</span></div>
      </header>
    </>
  )
}
export default NavigationHero
