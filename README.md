# TimeTrail

Historical exploration site with a cinematic time-machine intro. React + Vite, frontend only.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

- Content: `src/data/*.json` (bilingual `{ "en", "ta" }` fields). UI text: `src/locales/en.json`, `ta.json`.
- Images: `src/assets/images/index.js` (optional remote URL per key; built-in SVG artwork is the fallback).
- Intro: `TimeMachineIntro`, `TimePortal`, `TimeMachineTransition` in `src/components`, styled in `src/styles/animations.css`.
