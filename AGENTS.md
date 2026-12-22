# AGENTS.md

Instructions and guardrails for AI coding agents working in `rkirkpatrick.github.io`.

## Project Overview

Personal portfolio Single Page Application (SPA) for **Ryan Kirkpatrick**, deployed via **GitHub Pages** from the tracked `docs/` folder and served at `https://www.ryankirkpatrick.net` (`https://rkirkpatrick.github.io/`).

- **Framework:** React 18 (`react@^18.3.1`, `react-dom@^18.3.1`)
- **Build & Test Tooling:** Vite 6 (`vite.config.js`) + Vitest 5 (`jsdom`)
- **Routing:** React Router v5 (`react-router-dom@^5.3.4` + `react-router-hash-link@^2.4.3`)
- **Head Management:** `react-helmet-async` v2
- **Content & Code Blocks:** `react-markdown` v9 + `react-syntax-highlighter` (Prism `tomorrow` theme)
- **Contact Form:** `@formspree/react`
- **Styling:** Custom CSS with CSS variables, dark mode (`Darkmode.jsx`), and Neumorphic utility classes (`Neumorphic.css`)

See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design and [DEVELOPMENT.md](./DEVELOPMENT.md) for local setup and deployment steps.

---

## Critical Guardrails & Pitfalls

1. **Do NOT run `npm run build` unless explicitly asked to produce a release build:**
   - `vite.config.js` sets `build.outDir: "docs"` with `emptyOutDir: true` and `sourcemap: false`. Running `npm run build` rewrites tracked production bundles in `docs/`.
   - Keep `public/404.html` and `public/CNAME` in sync with root `404.html` and `CNAME` so Vite automatically copies both into `docs/` on build (no POSIX `cp` step required).
   - **Never** create a `public/index.html` file—Vite's HTML entry point is the root `index.html`, and a file in `public/index.html` would overwrite the built `docs/index.html`.
2. **Do NOT commit, push, or rewrite git history unless explicitly instructed:**
   - Default branch is `master`.
3. **Use React Router v5 APIs (not v6) and preserve `<Router>` outside `<StrictMode>`:**
   - Use `<Switch>`, `<Route exact path="...">`, `render={() => ...}`, and `useHistory()`. Do **not** introduce `<Routes>`, `element={...}`, or `useNavigate()`.
   - In `src/index.jsx`, keep `<BrowserRouter>` **outside** `<React.StrictMode>` to prevent the React 18 dev double-mount bug with React Router v5 listeners.
4. **Ignore legacy vanilla JS files in `public/javascript/`:**
   - `public/javascript/darkmode.js` and `public/javascript/toggle-nav.js` are unreferenced pre-React remnants (not loaded by `index.html`).
   - Active dark mode logic lives in `src/Layout/Common/Darkmode.jsx` (`Darkmode.css`), and mobile/desktop navigation toggling lives in `src/Layout/Common/Header.jsx` (`Menu.css`).
5. **Public repository privacy & asset hygiene:**
   - Everything in `src/`, `public/`, `.env`, and `docs/` is publicly visible on GitHub. Never place private API keys or sensitive PII in `.env` or source files.
   - Personal location text in `src/Layout/About.jsx` is intentionally Base64-decoded on mount (`atob(...)` inside `useEffect`) to deter basic static text scrapers—preserve this pattern when updating location info.
   - Keep production source maps disabled (`build.sourcemap: false` in `vite.config.js`), and strip EXIF/GPS metadata from any new photos added under `src/img/` or `public/img/`.
   - Use GitHub's noreply address (`39039840+RKirkpatrick@users.noreply.github.com`) for repo commits rather than personal email addresses.

---

## Code Style & Conventions

- **Formatting:**
  - **Indentation:** Tabs (`\t`), not spaces.
  - **Quotes & Semicolons:** Double quotes (`"..."`) in JS/JSX and trailing semicolons (`;`).
  - **Component Files:** `.jsx` extension under `src/Layout/` using PascalCase filenames for shared components (`src/Layout/Common/*.jsx`) and existing camelCase/lowercase filenames for project pages (`src/Layout/Projects/*.jsx`).
- **Links:**
  - Internal routes: `<Link to="/...">` from `react-router-dom`.
  - Anchor/section jumps: `<HashLink smooth to="/#section">` from `react-router-hash-link`.
  - External URLs: Always use `<ExtLink to="https://...">` from `src/Layout/Common/ExtLink.jsx` (enforces `target="_blank"` and `rel="noopener noreferrer"`).
- **Environment Metadata:**
  - Reference `process.env.REACT_APP_AUTHOR` and `process.env.REACT_APP_SLOGAN` (defined in `.env` and injected via `vite.config.js` `define`) for page titles, `<Helmet>` tags, and copyright attributions rather than hardcoding author strings.
- **Styling & Theming:**
  - Reuse neumorphic classes from `src/Layout/Common/Neumorphic.css` (`neu-flat`, `neu-flat-hover-concave`, `neu-pressed`, `neu-concave`, `neu-convex`, `radius-scaled`).
  - Colors must respect CSS custom properties defined on `:root` in `src/App.css` (`--backgroundcolor`, `--textcolor`, `--navbackground`, `--neumorphic-tl`, `--neumorphic-br`, etc.) so light and dark themes both render legibly.

---

## Common Workflows

### Adding or Editing a Project Page
1. Create or edit the project component in `src/Layout/Projects/<projectName>.jsx`. The component receives `{ title }` as a prop from the project router.
2. Register the route in `projectRoutes` inside `src/Layout/Projects/index.jsx` under `School`, `Personal`, or `Business`:
   ```jsx
   {
   	path: "/projects/my-project",
   	component: MyProject,
   	title: "My Project Title",
   }
   ```
   - Registering here automatically generates both the `<Route>` (with `<Helmet>` document title) and the `<Header>` Projects mega-menu link.
   - Set `hidden: true` on a route entry if it should remain routable without appearing in the mega-menu.
   - If you add or remove a top-level category key on `projectRoutes`, update `--project-menu-columns` in `src/App.css` to match the category count.
3. Place project gallery screenshots under `public/img/<project>/` and render them with `<Masonry path="/img/<project>/" images={[...]} />` (`src/Layout/Common/Masonry.jsx`).
4. For Markdown-heavy writeups, wrap template literals in `<ReactMarkdown components={CodeMarkdown}>` using `CodeMarkdown` from `src/Layout/Common/CodeHL.jsx`.

### Updating Resume / Bio Content
- Edit `src/Layout/About.jsx`:
  - `#about`: Bio summary, portrait (`src/img/ryan-kirkpatrick-{320,640,1080}.jpg`), and contact links.
  - `#featured`: `<GithubCard>` entries (fetches live repo stats from `https://api.github.com/repos/{user}/{repo}`; language dot colors come from `src/Layout/Common/GithubColors.json`—ensure any new primary repo language exists in `GithubColors.json` to avoid undefined `.color` lookups).
  - `#work`: Work experience `<dl>` list.
  - `#education`: Education `<dl>` list.
  - `#skills`: `<Skill>` items (renders one FontAwesome icon or custom SVG logo per year of experience).
