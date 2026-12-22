# Ryan Kirkpatrick — Portfolio (`rkirkpatrick.github.io`)

Source code and static GitHub Pages build for [www.ryankirkpatrick.net](https://www.ryankirkpatrick.net) ([rkirkpatrick.github.io](https://rkirkpatrick.github.io/)).

Built with **React 18**, **Vite 6**, **Vitest 5**, **React Router v5**, **Formspree**, and custom **Neumorphic CSS** with light/dark theme support.

## Quick Start

```bash
# Install dependencies
npm ci

# Start local development server (http://localhost:3000)
npm start
```

## Repository Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — Component hierarchy, client-side routing & GitHub Pages `404.html` deep-link recovery, theme engine, external integrations, and directory structure.
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** — Local environment setup, adding project pages, Markdown helper scripts, cross-platform build commands, and deploying to `docs/`.
- **[AGENTS.md](./AGENTS.md)** — Coding conventions, guardrails, and common task workflows for AI coding agents.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` / `npm run dev` | Runs the Vite dev server at `http://localhost:3000`. |
| `npm test` | Runs the Vitest + React Testing Library test suite (`vitest run`). |
| `npm run build` | Builds the production bundle into `docs/` (no source maps) and copies `public/404.html` and `public/CNAME` into `docs/` for GitHub Pages. |
| `npm run preview` | Previews the built `docs/` bundle locally. |
