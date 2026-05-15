# RED Prototype Skeleton

Phaser 3 + TypeScript + Vite. Proof that the toolchain works — a screen renders, input is read, the frame loop ticks. No game logic yet.

Stack rationale lives in [RED-2 / stack-decision](/RED/issues/RED-2#document-stack-decision).

## Requirements

- Node.js 18+ (tested on Node 22)
- npm (or pnpm — package-lock not committed yet)

## Run it locally

```bash
npm install
npm run dev
```

Vite prints a URL (default `http://localhost:5173`). Open it. You should see:

- A title and instructions.
- A red square in the middle of the canvas.
- A live FPS / frame counter top-left.
- Arrow keys or WASD move the square. That proves the frame loop and input wiring.

## Build it

```bash
npm run build
```

Outputs a static bundle in `dist/`. The build step runs `tsc --noEmit` first as a typecheck gate, then Vite produces the bundle.

Preview the built bundle:

```bash
npm run preview
```

## Deploy it

**Live build:** https://rumpers.github.io/red-prototype/

`git push` to `main` → GitHub Actions builds and publishes to GitHub Pages. No manual upload step.

The pipeline is defined in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `npm ci`
2. `npm run build` (typecheck + Vite bundle into `dist/`)
3. Upload `dist/` as a Pages artifact and deploy.

`vite.config.ts` sets `base: "./"` so the bundle works from any path — GitHub Pages project subpath, itch.io zip, or a Vercel/Netlify preview, no config change needed.

### First-time Pages setup

Enable Pages once on a fresh clone of this repo (or a fork):

```bash
gh api -X POST /repos/<owner>/<repo>/pages -f build_type=workflow
```

Then push to `main`. The Action handles every deploy after that.

### Alternative: itch.io HTML upload

Same `dist/` works as an itch.io HTML build when we want a playable page off GitHub:

```bash
npm run build
cd dist && zip -r ../red-prototype.zip . && cd ..
```

Upload on itch.io with kind **HTML**, mark "This file will be played in the browser", viewport 960×540.

## Layout

```
.
├── index.html              # Vite entry, mounts the canvas in #game
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── main.ts             # Phaser.Game config + scene registration
    └── scenes/
        └── HelloScene.ts   # The hello-world: title, square, input, FPS readout
```

## Scripts

| Script             | What it does                                          |
| ------------------ | ----------------------------------------------------- |
| `npm run dev`      | Vite dev server with HMR on `:5173`                   |
| `npm run build`    | Typecheck (`tsc --noEmit`) + production bundle        |
| `npm run preview`  | Serve the built `dist/` bundle locally                |
| `npm run typecheck`| Typecheck only, no bundle                             |

## Status

Skeleton only. This is intentionally the smallest thing that proves the loop runs end-to-end. Vertical-slice prototype work is tracked in [RED-5](/RED/issues/RED-5). Deploy pipeline ([RED-6](/RED/issues/RED-6)) is live — see the **Deploy it** section above.
