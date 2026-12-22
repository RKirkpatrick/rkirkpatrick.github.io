# Development & Deployment Guide

Local setup, content authoring workflows, and GitHub Pages release instructions for `rkirkpatrick.github.io`.

---

## Prerequisites

- **Node.js & npm:**
  - CI targets **Node.js 24.x** (`.github/workflows/build.yml`). Node.js 22 LTS or newer is recommended (required by Vitest 5).
- **Python 3** *(optional)*: Only needed if running the local Markdown-escaping helper scripts (`convertMarkdown.py` / `convertMarkdown2.py`).

---

## Local Development

Install dependencies:

```bash
npm ci
# or: npm install
```

Start the local Vite dev server at `http://localhost:3000`:

```bash
npm start
# or: npm run dev
```

Preview the compiled `docs/` production bundle locally:

```bash
npm run preview
```

When running on `localhost`:
- **Google Analytics** (`index.html`) automatically enables `debug_mode: true`.
- **Formspree** (`src/Layout/Contact.jsx`) automatically sets `{ debug: true }`.

---

## Authoring Content

### Adding a New Project Writeup
1. Create a new component in `src/Layout/Projects/<slug>.jsx` accepting `{ title }`:
   ```jsx
   import { ExtLink } from "../Common/ExtLink";

   const ExampleProject = ({ title }) => {
   	return (
   		<>
   			<article>
   				<h1>{title}</h1>
   			</article>
   			<article>
   				<h2>Overview</h2>
   				<p>Project details...</p>
   				<ExtLink to="https://github.com/RKirkpatrick/example">
   					Source Code
   				</ExtLink>
   			</article>
   		</>
   	);
   };

   export default ExampleProject;
   ```
2. Register the component in `projectRoutes` inside `src/Layout/Projects/index.jsx` under `School`, `Personal`, or `Business`. Both the `<Route>` and the top navigation mega-menu update automatically.
3. Store screenshots in `public/img/<slug>/` (strip EXIF/GPS metadata from photos before committing) and reference them via `/img/<slug>/<filename>` (e.g., with `<Masonry>` from `src/Layout/Common/Masonry.jsx`).

### Using Markdown Conversion Helpers
Several project pages embed raw Markdown inside JSX template literals via `<ReactMarkdown>`. Two small Python utilities in the repo root assist with escaping raw Markdown copied into a local `test.txt` file (writing output to `test2.txt`—do not commit temporary `test*.txt` files):
- `python convertMarkdown2.py` — wraps `test.txt` in backticks and escapes internal `` ` `` characters for pasting into `<ReactMarkdown>{`...`}</ReactMarkdown>`.
- `python convertMarkdown.py` — converts `test.txt` into `"...\n" +` concatenated JS string lines.

---

## Building & Deploying to GitHub Pages

GitHub Pages serves static files directly from the committed **`docs/`** folder on the `master` branch using custom domain `www.ryankirkpatrick.net` (`CNAME`).

Run on Linux, macOS, or Windows (PowerShell/cmd):

```bash
npm run build
```

Vite builds directly into `docs/` (with `sourcemap: false` per `vite.config.js`) and copies `public/404.html` and `public/CNAME` into `docs/`.

### Pre-Commit Deployment Checklist
Before committing a production build:
1. Verify `docs/CNAME` exists and contains `www.ryankirkpatrick.net`.
2. Verify `docs/404.html` exists (required for client-side route reloads on GitHub Pages).
3. Verify no `*.map` source maps exist under `docs/`.
4. Review `git status` and `git diff` to ensure no unintended temporary files or private data were included.
5. Commit both `src/` changes and the regenerated `docs/` artifacts to `master`, then push to deploy.

---

## Testing & Auditing

```bash
npm test
```

Runs `vitest run` in non-watch mode using `jsdom` and `@testing-library/react` (`src/App.test.jsx` stubs `fetch` for `GithubCard` and verifies that the `About` heading and author link render).

To check dependencies for known security advisories:

```bash
npm audit
```
