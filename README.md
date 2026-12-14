# Prakash Reddy — The Engineering Fieldbook

A personal AI engineering portfolio with a Ramayana-inspired visual language: open landscapes, ink, old gold, and interactive parchment.

**Live:** [hello-world-prakash.github.io](https://hello-world-prakash.github.io/)

## The experience

- A short, skippable arrow-and-portal entrance once per browser tab session; reduced-motion preferences skip it.
- A fixed navigation bar and a native full-screen mobile menu with keyboard focus containment.
- Break the Answer: three fictional handbook questions comparing keyword ranking with date, scope, and topic checks. It runs in the browser without an API or model.
- A featured public project, AgentOps Governance Platform, with an interactive decision walkthrough.
- Scannable case-study cards with the problem, contribution, validation evidence, and related public projects.
- Five selectable visual chapters connecting engineering practice to knowledge, bridges, precision, reliability, and scale.
- A résumé-grounded career timeline, education, certifications, and direct contact links.
- A [public résumé](https://hello-world-prakash.github.io/resume.html) with browser print / save-as-PDF support.
- AVIF/WebP artwork, responsive layouts, semantic disclosures, skip navigation, and reduced-motion support.

## Run locally

Requires Node.js 22.12+ and npm.

```bash
npm ci
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

```bash
npm run check
```

This runs ESLint, the evidence lab’s scenario tests, and a production build. GitHub Actions runs the same checks before publishing pushes to `main` to GitHub Pages.

## Source structure

- `src/components/Journal.jsx`: page composition, journey, credentials, and contact.
- `src/components/NavigationHero.jsx`: navigation and opening landscape.
- `src/components/FeaturedProject.jsx`: synthetic governance walkthrough.
- `src/components/WorkScrolls.jsx`: professional case-study cards.
- `src/components/CraftGallery.jsx`: visual chapters and tool index.
- `src/components/PortalIntro.jsx`: accessible, skippable entrance.
- `src/components/Reveal.jsx`: state-driven scroll reveals.
- `src/data/content.js`: profile and résumé-grounded content.
- `src/Portfolio.css`: journal design and responsive layouts.
- `src/App.css`: entrance animation and shared reveal styles.
- `public/resume.html`: print-friendly public résumé; update alongside profile content.

## Content, evidence, and privacy

Employment descriptions are kept separate from public personal projects. No unsupported performance metrics, customer outcomes, or production-readiness claims are added.

The featured walkthrough is a **client-side illustration**, not a running claims service or AI model. Its three synthetic examples explain policy behavior documented in the [AgentOps source](https://github.com/Hello-world-Prakash/agentops-governance-platform), including its [policy engine](https://github.com/Hello-world-Prakash/agentops-governance-platform/blob/HEAD/backend/app/governance/policy_engine.py) and [workflow tests](https://github.com/Hello-world-Prakash/agentops-governance-platform/tree/HEAD/backend/tests). A permitted recommendation is not a finalized claim payment.

Public contact details are limited to the existing professional email, LinkedIn, and GitHub links. The original private résumé document, phone number, and address are not bundled. The public résumé contains the professional details already presented by the portfolio.

The contact identity uses a PR monogram. No personal portrait is included.

## Artwork

The seven original, generated portfolio landscapes are retained. Ramayana-inspired figures and symbolic environments belong to the visual narrative; the portfolio owner is not portrayed as a sacred figure. The artwork is an interpretation, not a historical representation.

## Manual regression checks

When changing the experience, verify:

1. The arrow entrance finishes and can be skipped with the button or Escape.
2. At desktop, tablet, and mobile widths, navigation stays visible and does not clip.
3. Mobile menu focus stays in the dialog; closing restores page scrolling.
4. All three decision examples and four workflow stages update visibly.
5. Fieldbook cards keep their problem, contribution, evidence, and project links visible at every viewport.
6. All five craft chapters show their matching content without overlap.
7. Résumé, contact, source, and internal chapter links resolve correctly.
8. Reduced motion is respected, and the page has no horizontal overflow.
