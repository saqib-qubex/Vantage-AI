# React Bits islands (static marketing pages)

Vite + React + TypeScript build that progressive-enhances the static HTML pages via `data-rb` attributes. Output is committed to `/assets/rb/` (GitHub Pages has no CI build).

```
npm install
npm run build
```

Stable filenames: `rb-islands.js`, `rb-islands.css`, plus a lazy `Silk.js` chunk. Pages load the script with `?v=1`.

CSS imports Tailwind **theme + utilities only** (no Preflight) so `styles.css` is untouched. Utilities are scoped under `.rb-island`.

React Bits TS+TW sources live in `src/reactbits/` (same pins as the immigration landing page). This package does not modify `immigration/` or the immigration landing components.
