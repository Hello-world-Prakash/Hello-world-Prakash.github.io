import Reveal from './Reveal'

function ChapterSection({ chapter }) {
  const avifImage = chapter.image.replace(/\.webp$/, '.avif')

  return (
    <section
      id={chapter.id}
      className={`chapter chapter--${chapter.alignment} ${chapter.layout ? `chapter--${chapter.layout}` : ''}`}
      style={{ '--chapter-position': chapter.focalPoint }}
    >
      <div className="chapter__image-wrap">
        <picture>
          <source srcSet={avifImage} type="image/avif" />
          <source srcSet={chapter.image} type="image/webp" />
          <img
            className="chapter__image"
            src={chapter.image}
            alt={chapter.imageAlt}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <span className="chapter__image-number" aria-hidden="true">{chapter.number}</span>
      </div>

      <Reveal className="chapter__content">
        <p className="eyebrow"><span>{chapter.name}</span> · {chapter.label}</p>
        <h2>{chapter.title}</h2>
        <p className="chapter__description">{chapter.description}</p>
        <ul className="tag-list" aria-label={`${chapter.name} tools`}>
          {chapter.tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </Reveal>
    </section>
  )
}

export default ChapterSection
