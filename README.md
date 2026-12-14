# gakuokairu.com

An Astro site with a React terminal and a Three.js monitor. The CSS case remains
available if WebGL 2 is unavailable. The earlier design is available in the
design studio at `/studio/`.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output to dist/
npm run preview  # serve the built output
npm run check    # type-check .astro / .ts / .tsx
```

## Terminal

- `src/pages/index.astro` sets page metadata and loads the React app.
- `src/App.jsx` handles navigation, with content in `src/sections/` and `src/projects.js`.
- `src/Monitor.jsx` controls power, brightness, and the 3D housing in `src/housing.js`.
- `src/styles/index.css` applies the grain over the entire scene.

## Studio preview

## Layout

```
src/
  data/                experience, projects, skills, site metadata
  pages/studio/preview.astro    the whole site — one scrolling page
  components/
    DetailModal.astro  the click-to-expand popup + its data + its script
    Nav.astro          section-anchor nav
    Footer.astro
    CommandPalette.jsx React island — ⌘K, scrolls to sections
    ThemeToggle.jsx    React island
    ScrollProgress.jsx React island
  layouts/Base.astro   shell: head, nav, footer, palette
  lib/theme.js         theme store shared across islands
  styles/global.css    tokens + all styling
```

## The detail modal

Experience and project cards carry `data-detail-id`. `DetailModal.astro` embeds
a JSON blob of every entry (built from `src/data/experience.ts` and
`projects.ts`) plus a small vanilla script that populates and opens a native
`<dialog>` on click. No React island for this — `<dialog>` gives focus
trapping and Esc-to-close for free, and a popup this simple doesn't need
hydration.

To add detail to a card, add an `insight` string to its entry in
`src/data/experience.ts` or `projects.ts` — it renders as a "further thinking"
block in the modal. Leave it off and the modal just shows the bullets and
skills already on the card.

## Content notes

There's no separate long-form writing section. Anything worth saying about the
Argo Data work or the URL Shortener lives as a condensed `insight` paragraph in
that entry's modal, not as a standalone page — deliberately no
employer-specific architecture, since Argo Data is an active internship.

## Theme

`data-theme` on `<html>`, set by an inline script before first paint to avoid a
flash. Islands share state through `src/lib/theme.js` rather than React context,
since each island is its own React root and a provider can't span them.
