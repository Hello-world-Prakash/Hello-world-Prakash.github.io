import { PROFILE } from '../data/content'

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="shell footer__inner">
        <p className="eyebrow"><span>Samvada</span> · Let&apos;s connect</p>
        <h2>Have a hard AI problem<br /><em>worth solving?</em></h2>
        <a className="footer__email" href={`mailto:${PROFILE.email}`}>
          {PROFILE.email} <span aria-hidden="true">↗</span>
        </a>
        <div className="footer__identity">
          {PROFILE.photo ? (
            <img src={PROFILE.photo} alt={`${PROFILE.name}, ${PROFILE.role}`} />
          ) : (
            <span className="footer__portrait-mark" aria-hidden="true">PR</span>
          )}
          <div>
            <strong>{PROFILE.name}</strong>
            <p>{PROFILE.role} · Generative AI · RAG</p>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>AI Engineer · Generative AI · RAG</p>
          <div className="footer__links">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
