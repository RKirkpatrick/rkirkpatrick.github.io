# Development & Deployment Guide

Local setup, content authoring workflows, troubleshooting, and GitHub Pages release instructions for `rkirkpatrick.github.io`.

---

## Prerequisites

- **Node.js & npm:**
  - The repository was created with `react-scripts@5.0.0` and CI targets **Node.js 16.x** (`.github/workflows/build.yml`).
  - On **Node.js 17+** (Node 18 / 20 / 22), Webpack 5 inside `react-scripts@5.0.0` may throw `ERR_OSSL_EVP_UNSUPPORTED` unless OpenSSL's legacy provider is enabled:
    - **PowerShell:** `$env:NODE_OPTIONS="--openssl-legacy-provider"`
    - **Bash / zsh:** `export NODE_OPTIONS=--openssl-legacy-provider`
- **Python 3** *(optional)*: Only needed if running the local Markdown-escaping helper scripts (`convertMarkdown.py` / `convertMarkdown2.py`).

---

## Local Development

Install dependencies:

```bash
npm ci
# or: npm install
```

Start the local dev server at `http://localhost:3000`:

```bash
npm start
```

When running on `localhost`:
- **Google Analytics** (`public/index.html`) automatically enables `debug_mode: true`.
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
3. Store screenshots in `public/img/<slug>/` and reference them via `/img/<slug>/<filename>` (e.g., with `<Masonry>` from `src/Layout/Common/Masonry.jsx`).

### Using Markdown Conversion Helpers
Several project pages embed raw Markdown inside JSX template literals via `<ReactMarkdown>`. Two small Python utilities in the repo root assist with escaping raw Markdown copied into a local `test.txt` file (writing output to `test2.txt`—do not commit temporary `test*.txt` files):
- `python convertMarkdown2.py` — wraps `test.txt` in backticks and escapes internal `` ` `` characters for pasting into `<ReactMarkdown>{`...`}</ReactMarkdown>`.
- `python convertMarkdown.py` — converts `test.txt` into `"...\n" +` concatenated JS string lines.

---

## Building & Deploying to GitHub Pages

GitHub Pages serves static files directly from the committed **`docs/`** folder on the `master` branch using custom domain `www.ryankirkpatrick.net` (`CNAME`).

### On Linux / macOS / Git Bash / WSL
```bash
npm run build
```
This runs `react-scripts build` (outputting to `docs/` per `BUILD_PATH=docs` in `.env`) and copies `404.html` and `CNAME` into `docs/`.

### On Windows PowerShell
Because `package.json`'s `build` script chains POSIX `cp` with `&&`, either run `npm run build` inside **Git Bash**, or run the equivalent steps in PowerShell:
```powershell
npx react-scripts build
Copy-Item ./404.html ./docs/404.html -Force
Copy-Item ./CNAME ./docs/CNAME -Force
```

### Pre-Commit Deployment Checklist
Before committing a production build:
1. Verify `docs/CNAME` exists and contains `www.ryankirkpatrick.net`.
2. Verify `docs/404.html` exists (required for client-side route reloads on GitHub Pages).
3. Review `git status` and `git diff` to ensure no unintended temporary files or private data were included.
4. Commit both `src/` changes and the regenerated `docs/` artifacts to `master`, then push to deploy.

---

## Testing

```bash
npm test
```

> **Note:** `src/App.test.js` currently still holds the default Create React App boilerplate test (`renders learn react link`), which expects text not present in the portfolio and omits `<BrowserRouter>` and `<HelmetProvider>`. Update `src/App.test.js` to wrap `<App />` in `<BrowserRouter>` and `<HelmetProvider>` when adding component tests.
