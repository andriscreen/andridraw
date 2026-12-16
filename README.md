# Andraw

**Draw Ideas. Build Connections.**

Andraw is an online whiteboard and diagramming tool for sketching ideas, mapping concepts, and building connections. It is a modified version of the open-source [Excalidraw](https://github.com/excalidraw/excalidraw) project and keeps its drawing engine and native `.excalidraw` file format.

## Features

- Infinite canvas with hand-drawn shapes, arrows, connectors, freehand drawing, and text.
- Images, reusable libraries, selection, resize, rotation, zoom, and pan.
- Undo/redo, layers, keyboard shortcuts, and light/dark themes.
- Export to PNG, SVG, and clipboard; import and save `.excalidraw` drawings.
- Local-first editing and browser storage.
- Community localization and installable PWA support.

The English interface uses Andraw branding. Upstream locale resources are retained, so some non-English translations may still mention Excalidraw and should be reviewed before release in those languages.

Andraw does not include an Andraw-hosted collaboration, cloud-sync, share-link, or AI service. Those integrations need separately configured infrastructure (see [Integrations and environment variables](#integrations-and-environment-variables)).

## Requirements

- Node.js `>=22.13.0`
- pnpm `>=11.0.0` (the repository pins pnpm `11.28.12`)

Enable Corepack if needed, then install from the repository root:

```sh
corepack enable
corepack pnpm install --frozen-lockfile
```

## Development

```sh
corepack pnpm start
```

Vite serves the app at `http://localhost:3001`. The default development configuration keeps network-backed collaboration, sharing, and AI integrations disabled.

## Build and checks

```sh
corepack pnpm build:app
corepack pnpm test:typecheck
corepack pnpm test:code
corepack pnpm test:app --watch=false
```

The app build is written to `excalidraw-app/build`. `corepack pnpm build` also runs the version-generation step.

## Deploy to Vercel

Connect the GitHub repository to Vercel and use the repository root as the **Root Directory**. The project is a Vite static application; use the **Other** framework preset (the checked-in config sets `"framework": null`).

`vercel.json` configures:

- Install command: `pnpm install --frozen-lockfile --config.confirm-modules-purge=false`
- Build command: `pnpm build:app`
- Output directory: `excalidraw-app/build`

The build requires Node.js `>=22.13.0` and pnpm `>=11.0.0`. Vercel's GitHub integration supplies deployments and preview URLs; no private deployment token belongs in the client bundle.

## Integrations and environment variables

The editor and local `.excalidraw` import/export work without additional services. The checked-in `.env.development` and `.env.production` leave network-backed services unset; configure only the integrations you operate:

| Variable | Purpose |
| --- | --- |
| `VITE_APP_WS_SERVER_URL` | Socket.IO collaboration server |
| `VITE_APP_FIREBASE_CONFIG` | Firebase configuration for collaboration and remotely stored image files |
| `VITE_APP_BACKEND_V2_GET_URL` | Share-link retrieval API |
| `VITE_APP_BACKEND_V2_POST_URL` | Share-link creation API |
| `VITE_APP_AI_BACKEND` | AI diagram-generation service |
| `VITE_APP_LIBRARY_URL` | Public library endpoint (defaults to the upstream Excalidraw public library service) |
| `VITE_APP_LIBRARY_BACKEND` | Backend for publishing libraries |
| `VITE_APP_SITE_URL` | Canonical site URL used for page metadata and the generated sitemap; defaults to `https://andraw.vercel.app` |

Set these as Vercel **build-time** environment variables for the Production and Preview environments where needed. Vite variables are embedded in browser assets: never put server secrets in a `VITE_*` variable. Firebase web configuration is client-visible by design and must be protected with Firebase security rules. A WebSocket URL alone does not provide Firebase storage or the share-link API; those services need their own compatible deployments and access controls.

The public library endpoint is an upstream public service by default. Replace it with a service you control if you do not want that dependency. No Andraw collaboration server, Firebase project, share API, or AI backend is provisioned by this repository or by Vercel.

## Attribution and license

Andraw is a modified version of the open-source Excalidraw project, not a rewrite of its drawing engine. The original source project is [excalidraw/excalidraw](https://github.com/excalidraw/excalidraw). The original MIT License and copyright notices are retained in [`LICENSE`](./LICENSE).

Andraw branding and icons identify this distribution; they do not change the license or attribution requirements for the upstream code.
