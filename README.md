# Ryan Kirkpatrick — Portfolio (`rkirkpatrick.github.io`)

Source code and static GitHub Pages build for [www.ryankirkpatrick.net](https://www.ryankirkpatrick.net) ([rkirkpatrick.github.io](https://rkirkpatrick.github.io/)).

Built with **React 17**, **React Router v5**, **Create React App (`react-scripts` 5)**, **Formspree**, and custom **Neumorphic CSS** with light/dark theme support.

## Quick Start

```bash
# Install dependencies
npm ci

# Start local development server (http://localhost:3000)
npm start
```

*(If running Node.js 17+, set `NODE_OPTIONS=--openssl-legacy-provider` before running `npm start` or `npm run build`.)*

## Repository Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** — Component hierarchy, client-side routing & GitHub Pages `404.html` deep-link recovery, theme engine, external integrations, and directory structure.
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** — Local environment setup, adding project pages, Markdown helper scripts, Windows/POSIX build commands, and deploying to `docs/`.
- **[AGENTS.md](./AGENTS.md)** — Coding conventions, guardrails, and common task workflows for AI coding agents.

## Scripts

| Command | Description |
| :--- | :--- |
| `npm start` | Runs the app in development mode at `http://localhost:3000`. |
| `npm test` | Launches the Jest / React Testing Library runner. |
| `npm run build` | Builds the production bundle into `docs/` (via `BUILD_PATH=docs` in `.env`) and copies `404.html` and `CNAME` into `docs/` for GitHub Pages. |
