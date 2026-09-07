import { useState } from 'react'
import { CHAPTERS, CAPABILITIES } from '../data/content'
import Reveal from './Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'

function CraftGallery() {
  const [selected, setSelected] = useState(1)
  const reducedMotion = useReducedMotion()
  const chooseChapter = (index, button) => {
    const opening = selected !== index
    setSelected(opening ? index : null)
    if (opening && window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() => button.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' }))
    }
  }
  return (
    <section id="expertise" className="craft journal-section" aria-labelledby="craft-title">
      <div className="wrap">
        <Reveal className="section-intro"><div><p className="kicker">02 / Shilpa <span>The craft</span></p><h2 id="craft-title">Ancient principles.<br /><em>Modern practice.</em></h2></div><p>Five ideas shape how I build.<br />Choose a chapter to look closer.</p></Reveal>
        <div className="craft-gallery">
          {CHAPTERS.map((chapter, index) => (
            <article key={chapter.id} className={'craft-panel ' + (selected === index ? 'is-selected' : '')} style={{ '--art': `image-set(url('${chapter.image.replace('.webp', '.avif')}') type('image/avif'), url('${chapter.image}') type('image/webp'))`, '--position': chapter.focalPoint }}>
              <button className="craft-panel__selector" onClick={event => chooseChapter(index, event.currentTarget)} aria-expanded={selected === index} aria-controls={'craft-' + chapter.id} aria-label={chapter.name + ': ' + chapter.label}>
                <span>{chapter.number}</span><strong>{chapter.name}</strong><small>{chapter.label}</small><i aria-hidden="true">{selected === index ? '−' : '+'}</i>
              </button>
              <div className="craft-panel__content" id={'craft-' + chapter.id} hidden={selected !== index}>
                <h3>{chapter.title}</h3><p>{chapter.description}</p>
                <ul>{chapter.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <div className="tool-index">
          <p className="kicker">Tools of the craft</p>
          <div>{CAPABILITIES.map(item => <details key={item.title}><summary>{item.title}<span aria-hidden="true">+</span></summary><p>{item.description}</p></details>)}</div>
        </div>
      </div>
    </section>
  )
}
export default CraftGallery
