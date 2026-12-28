# VantageAI for Immigration Law

Standalone Vite + React + TypeScript + Tailwind landing page for `/immigration/`.

- Source lives here (`immigration-app/`).
- Production static output is built to `../immigration/` with `base: '/immigration/'` so GitHub Pages serves `https://getvantage.tech/immigration/`.
- React Bits TypeScript + Tailwind sources are pinned in `src/components/reactbits/`.

```bash
npm install
npm run typecheck   # tsc --noEmit
npm run build       # writes ../immigration/
```

Serve the **repo root** (not this folder) to verify paths:

```bash
npx serve .. -p 4173
# open http://localhost:4173/immigration/
# alias  http://localhost:4173/legal/immigration/
```
