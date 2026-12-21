# AGENTS.md

Instructions and guardrails for AI coding agents working in `rkirkpatrick.github.io`.

## Project Overview

Personal portfolio Single Page Application (SPA) for **Ryan Kirkpatrick**, deployed via **GitHub Pages** from the tracked `docs/` folder and served at `https://www.ryankirkpatrick.net` (`https://rkirkpatrick.github.io/`).

- **Framework:** React 17 (`react-scripts` 5.0.0 / Create React App, non-ejected)
- **Routing:** React Router v5 (`react-router-dom@^5.2.0` + `react-router-hash-link@^2.4.3`)
- **Head Management:** `react-helmet-async`
- **Content & Code Blocks:** `react-markdown` v6 + `react-syntax-highlighter` (Prism `tomorrow` theme)
- **Contact Form:** `@formspree/react`
- **Styling:** Custom CSS with CSS variables, dark mode (`Darkmode.jsx`), and Neumorphic utility classes (`Neumorphic.css`)

See [ARCHITECTURE.md](./ARCHITECTURE.md) for system design and [DEVELOPMENT.md](./DEVELOPMENT.md) for local setup and deployment steps.

---

## Critical Guardrails & Pitfalls

1. **Do NOT run `npm run build` unless explicitly asked to produce a release build:**
   - `.env` sets `BUILD_PATH=docs`, which is the committed GitHub Pages publish directory. Running `npm run build` rewrites tracked production bundles in `docs/`.
   - The `build` script in `package.json` (`react-scripts build && cp ./404.html ./docs/404.html && cp ./CNAME ./docs/CNAME`) uses POSIX `&&` and `cp`. It runs as-is in Linux CI / Git Bash / WSL, whereas Windows PowerShell 5.1 does not support `&&` directly.
2. **Do NOT commit, push, or rewrite git history unless explicitly instructed:**
   - Default branch is `master`.
3. **Use React Router v5 APIs (not v6):**
   - Use `<Switch>`, `<Route exact path="...">`, `render={() => ...}`, and `useHistory()`.
   - Do **not** introduce `<Routes>`, `element={...}`, or `useNavigate()`.
4. **Ignore legacy vanilla JS files in `public/javascript/`:**
   - `public/javascript/darkmode.js` and `public/javascript/toggle-nav.js` are unreferenced pre-React remnants (not loaded by `public/index.html`).
   - Active dark mode logic lives in `src/Layout/Common/Darkmode.jsx` (`Darkmode.css`), and mobile/desktop navigation toggling lives in `src/Layout/Common/Header.jsx` (`Menu.css`).
5. **Known `src/App.test.js` state:**
   - `src/App.test.js` still contains Create React App's default `/learn react/i` boilerplate test and does not wrap `<App />` in `<BrowserRouter>` and `<HelmetProvider>`. Expect `npm test` to fail until `src/App.test.js` is updated with proper providers and assertions.
6. **Public repository privacy & obfuscation:**
   - Everything in `src/`, `.env`, and `docs/` is publicly visible on GitHub. Never place private API keys or sensitive PII in `.env` or source files (use gitignored `.env*.local` only for local-only overrides, keeping in mind CRA still inlines `REACT_APP_*` into built bundles).
   - Personal location text in `src/Layout/About.jsx` is intentionally Base64-decoded on mount (`atob(...)` inside `useEffect`) to deter basic static text scrapers—preserve this pattern when updating location info.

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
  - Reference `process.env.REACT_APP_AUTHOR` and `process.env.REACT_APP_SLOGAN` (defined in `.env`) for page titles, `<Helmet>` tags, and copyright attributions rather than hardcoding author strings.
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
