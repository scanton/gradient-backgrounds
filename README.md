# Gradient Studio

Demo app for animated gradient backgrounds designed to sit behind digital greeting cards.

- **10 gradient styles** — Aurora Drift, Mesh Bloom, Silk Waves, Halo Spin, Rising Tide, First Light, Lumen, Prism Veil, Nebula, Still Water
- **25 preset color palettes**, 5 colors each — every palette works with every style
- **Resizable preview** — width/height sliders; backgrounds never distort at any aspect ratio (circular shapes are sized from the container's larger dimension, not stretched)
- **Adjustable animation** — a 0–100% speed slider scales both tempo and movement amplitude (0 = still, ~20% = gently noticeable, 100% = lively); transform-only animations, respects `prefers-reduced-motion`
- **Sample greeting card overlay** to preview real-world contrast

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## How it works

Each style is a set of absolutely-positioned layers defined in [app/gradients.css](app/gradients.css). Palettes are injected as CSS custom properties (`--c1`–`--c5`) plus `--maxd`, the larger of the container's two dimensions in px. Blobs and rotating conic layers are sized from `--maxd` with `aspect-ratio: 1`, so resizing the container reveals more or less of the composition instead of stretching it.

- [lib/palettes.ts](lib/palettes.ts) — the 25 palettes
- [lib/gradients.ts](lib/gradients.ts) — style metadata
- [components/GradientBackground.tsx](components/GradientBackground.tsx) — layer markup per style
- [app/page.tsx](app/page.tsx) — the demo UI

## Deploy

Standard Next.js app — push to GitHub and import into Vercel; no configuration needed.
