# CalculatorHub

A frontend-only, static calculator website starter built with HTML, CSS, and vanilla JavaScript.

## Stack

- Static HTML generated from reusable templates
- Vanilla JavaScript for search, navigation, and calculator logic
- Minified production CSS and JS bundled with `esbuild`

## Structure

```text
src/
  assets/        Static SVG assets
  data/          Site, calculator, blog, and content-page config
  scripts/       Small frontend runtime
  styles/        Shared styles
  templates/     Reusable page and section renderers
scripts/
  build.mjs      Static site generator and production build
dist/            Generated production site
```

## Build

```bash
npm install
npm run build
```

## Adding a new calculator

1. Add a new config object in `src/data/calculators.mjs`.
2. Add a matching initializer in `src/scripts/main.js` if the calculator needs custom logic.
3. Run `npm run build`.

The build script will generate a clean URL under `dist/calculators/<slug>/index.html`.
