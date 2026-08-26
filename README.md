# Prakash Reddy — AI Engineer Portfolio

A cinematic, responsive portfolio for Prakash Reddy, an AI Engineer specializing in generative AI, retrieval-augmented generation, Python services, React applications, and AWS delivery.

The visual system is called **Dharma & Intelligence**. It draws respectfully from symbolic Ramayana landscapes—knowledge, bridges, precision, restoration, scale, and journey—without portraying the portfolio owner as a sacred figure or reproducing existing devotional artwork.

## Experience

- Purpose-led hero and clear recruiter-facing positioning
- Five visual engineering chapters covering AI, RAG, full-stack systems, reliability, and cloud delivery
- Resume-grounded capability matrix and confidential case studies
- Career timeline, education, certifications, and direct contact links
- Responsive navigation and layout for desktop, tablet, and mobile
- Keyboard focus, skip navigation, semantic structure, and reduced-motion support
- Responsive AVIF/WebP chapter imagery with lazy loading and a lightweight CSS animation system
- Automated lint and production-build checks with GitHub Actions

## Run locally

Requires Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

## Quality checks

```bash
npm run check
```

## Deployment

Pushes to `main` run the quality checks and deploy the production build to
[prakash9121.github.io](https://prakash9121.github.io/) through GitHub Pages.

## Structure

```text
public/
└── images/                 # Original portfolio artwork
src/
├── components/             # Hero, chapters, work, journey, and footer
├── data/content.js         # Profile and resume-grounded content
├── hooks/                  # Accessibility preferences
├── App.jsx
└── App.css
package.json
```

## Content and privacy

Public contact details are intentionally limited to email and LinkedIn. The downloadable resume is not bundled because it contains additional personal information. Enterprise work is described at an appropriate, non-confidential level and does not claim unsupported performance metrics.

## Artwork

The seven landscape illustrations were generated specifically for this portfolio. They use anonymous silhouettes, symbolic architecture, natural environments, and abstract system motifs. They are served as AVIF with WebP fallbacks and should not be presented as historical or devotional depictions.

The contact identity block uses a PR monogram while `PROFILE.photo` is empty. To use a professional headshot later, add an optimized portrait to `public/images` and set `PROFILE.photo` in `src/data/content.js` to its public path.
