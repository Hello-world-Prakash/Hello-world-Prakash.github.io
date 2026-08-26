import { useEffect, useState } from 'react'
import { PROFILE } from '../data/content'

const NAV_ITEMS = [
  { label: 'Expertise', href: '#expertise' },
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'Education', href: '#education' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  )
}

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const closeMenu = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const updateNavigation = () => setScrolled(window.scrollY > 28)

    updateNavigation()
    window.addEventListener('keydown', closeMenu)
    window.addEventListener('scroll', updateNavigation, { passive: true })
    return () => {
      window.removeEventListener('keydown', closeMenu)
      window.removeEventListener('scroll', updateNavigation)
    }
  }, [])

  return (
    <>
      <nav className={`site-nav shell ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <a className="site-nav__brand" href="#home" aria-label={`${PROFILE.name}, home`}>
          <span className="site-nav__monogram">PR</span>
          <span className="site-nav__name">{PROFILE.name}</span>
        </a>

        <button
          className="site-nav__toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span />
          <span />
        </button>

        <div id="site-menu" className={`site-nav__menu ${menuOpen ? 'is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="site-nav__contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
      </nav>

      <header id="home" className="hero">
      <div className="hero__art" aria-hidden="true" />
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />
      <div className="hero__ram-focus" aria-hidden="true">
        <span className="hero__ram-orbit" />
        <p><span>Ram-inspired</span>Dharma in action</p>
      </div>

      <div className="hero__content shell">
        <div className="hero__copy">
          <p className="eyebrow"><span>Sankalpa</span> · Purpose</p>
          <h1><span>Building grounded</span><br /><em>intelligence.</em></h1>
          <p className="hero__lede">
            AI Engineer crafting generative AI, RAG, and full-stack systems that turn complex
            knowledge into dependable products.
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#work">
              Explore my work <ArrowIcon />
            </a>
            <a className="button button--quiet" href={`mailto:${PROFILE.email}`}>
              Start a conversation
            </a>
          </div>
        </div>

      </div>

      <a className="hero__scroll" href="#intro">
        <span>Begin the journey</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
      </header>
    </>
  )
}

export default Hero
