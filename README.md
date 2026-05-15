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

The build is static — drop `dist/` on any static host. Two paths supported by the chosen stack:

### itch.io (primary)

1. `npm run build`
2. Zip the contents of `dist/` (not the `dist/` folder itself — the zip root must contain `index.html`).
   ```bash
   cd dist && zip -r ../red-prototype.zip . && cd ..
   ```
3. On itch.io, create a new project, set kind to **HTML**, upload `red-prototype.zip`, mark it as "This file will be played in the browser", set viewport to 960×540, save.

A future ticket (RED-6) will automate this via `butler` CLI in CI.

### Static host preview (Vercel / Netlify / Cloudflare Pages)

Point any static host at this repo with:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

`vite.config.ts` sets `base: "./"` so the bundle works from any path (root or subdirectory), which is what itch.io and most preview hosts want.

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

Skeleton only. This is intentionally the smallest thing that proves the loop runs end-to-end. Vertical-slice prototype work is tracked in [RED-5](/RED/issues/RED-5). Deploy automation is [RED-6](/RED/issues/RED-6).
