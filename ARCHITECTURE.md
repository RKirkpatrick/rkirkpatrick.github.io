# Architecture

System architecture, routing design, component structure, and deployment pipeline for `rkirkpatrick.github.io` (`www.ryankirkpatrick.net`).

---

## High-Level Overview

The site is a purely client-side **React 17 Single Page Application** built with Create React App (`react-scripts` v5) and hosted statically on **GitHub Pages** from the repository's `docs/` directory. There is no custom backend server; dynamic features rely on third-party client-side integrations (Formspree, GitHub REST API, Google Analytics).

```mermaid
flowchart TD
    Browser["Browser (www.ryankirkpatrick.net)"]
    GHPages["GitHub Pages (serves /docs)"]
    FourOhFour["404.html (stores path in localStorage)"]
    IndexHTML["public/index.html -> docs/index.html"]
    IndexJS["src/index.js (BrowserRouter + HelmetProvider)"]
    AppJSX["src/App.jsx (restores localStorage path)"]
    LayoutJSX["src/Layout/index.jsx (Header + Switch + Footer)"]

    About["About.jsx (/)"]
    Projects["Projects/index.jsx (/projects/*)"]
    Contact["Contact.jsx (/contact)"]
    NotFound["NotFound.jsx (*)"]

    GitHubAPI["api.github.com (GithubCard.jsx)"]
    Formspree["Formspree API (Contact.jsx)"]

    Browser --> GHPages
    GHPages -- "Direct deep link (e.g. /contact)" --> FourOhFour
    FourOhFour -- "Redirect to root" --> IndexHTML
    GHPages -- "Root /" --> IndexHTML
    IndexHTML --> IndexJS --> AppJSX --> LayoutJSX
    LayoutJSX --> About
    LayoutJSX --> Projects
    LayoutJSX --> Contact
    LayoutJSX --> NotFound
    About --> GitHubAPI
    Contact --> Formspree
```

---

## Directory Layout

```text
rkirkpatrick.github.io/
├── .github/workflows/
│   └── build.yml            # GitHub Actions CI (Node 16.x: npm ci, build, test)
├── docs/                    # Compiled production output served by GitHub Pages
├── public/                  # Static assets copied verbatim into docs/ on build
│   ├── img/                 # Static project screenshots & portraits (/img/...)
│   ├── javascript/          # Legacy pre-React scripts (unreferenced)
│   ├── CNAME                # Custom domain declaration (www.ryankirkpatrick.net)
│   ├── index.html           # HTML shell (Material Icons, FontAwesome, gtag, reCAPTCHA)
│   ├── manifest.json        # PWA web app manifest
│   └── robots.txt           # Crawler directives
├── src/
│   ├── img/                 # Bundled portrait srcSet images & skill SVG logos
│   ├── Layout/
│   │   ├── Common/          # Reusable UI & theme components
│   │   │   ├── CodeHL.jsx       # Prism syntax highlighting & react-markdown adapter
│   │   │   ├── Darkmode.css     # Theme toggle switch styles
│   │   │   ├── Darkmode.jsx     # Dark/light CSS variable manager + localStorage
│   │   │   ├── ExtLink.jsx      # Safe external anchor wrapper (_blank + noopener)
│   │   │   ├── Footer.jsx       # Copyright footer & scroll-to-top HashLink
│   │   │   ├── GithubCard.css   # Repository card layout styles
│   │   │   ├── GithubCard.jsx   # Live GitHub repo metadata card
│   │   │   ├── GithubColors.json# GitHub language -> hex color lookup table
│   │   │   ├── Header.jsx       # Top navbar, mobile overlay & Projects mega-menu
│   │   │   ├── Masonry.jsx      # Multi-column image gallery with full-res links
│   │   │   ├── Menu.css         # Navbar, dropdown, mega-menu & overlay styles
│   │   │   ├── Neumorphic.css   # Soft-UI shadow/surface utility classes
│   │   │   ├── Skill.jsx        # Skill badge repeating icon per year of experience
│   │   │   └── Video.jsx        # Responsive iframe video embed
│   │   ├── Projects/
│   │   │   ├── index.jsx        # Data-driven projectRoutes registry & sub-router
│   │   │   └── *.jsx            # Individual school, personal, and business writeups
│   │   ├── About.jsx        # Home page: bio, contact, featured, work, education, skills
│   │   ├── Contact.jsx      # Formspree-backed contact form (/contact)
│   │   ├── NotFound.jsx     # 404 fallback route
│   │   └── index.jsx        # Page frame (Header, <main id="top"> Switch, Footer)
│   ├── App.css              # Global CSS variables, responsive layout & print styles
│   ├── App.jsx              # Root SPA path restoration & top-level Route
│   ├── index.css            # Base reset / typography defaults
│   └── index.js             # ReactDOM.render root with BrowserRouter & HelmetProvider
├── .env                     # Build config (BUILD_PATH=docs) & public author/slogan vars
├── 404.html                 # GitHub Pages 404 SPA redirect shim (copied to docs/)
├── CNAME                    # Custom domain file copied to docs/ during build
├── convertMarkdown.py       # Utility to convert raw text into concatenated JS strings
├── convertMarkdown2.py      # Utility to escape backticks for JS template literals
└── package.json             # Dependencies, scripts, and browserslist
```

---

## Routing & GitHub Pages Deep-Link Recovery

### Application Route Tree
1. **`src/index.js`** mounts `<BrowserRouter>` and `<HelmetProvider>`.
2. **`src/App.jsx`** renders `<Layout />` for `path="/"` and checks `localStorage.getItem("path")` on mount.
3. **`src/Layout/index.jsx`** renders `<Header />`, `<main id="top">`, and `<Footer />`, switching across:
   - `/projects` -> `src/Layout/Projects/index.jsx` (sub-switch over `projectRoutes`, falling back to `NotFound`)
   - `/contact` -> `src/Layout/Contact.jsx`
   - `/` (`exact`) -> `src/Layout/About.jsx` (with hash anchors `#about`, `#featured`, `#work`, `#education`, `#skills`)
   - `*` -> `src/Layout/NotFound.jsx`

### Static Host 404 Handling
Because GitHub Pages serves static files from `docs/`, requesting a deep URL (such as `/contact` or `/projects/raedam`) directly from the server triggers GitHub Pages' `docs/404.html`:
1. **`404.html`** strips the leading `/` from `window.location.pathname`, writes it to `localStorage.setItem("path", path)`, and redirects via `window.location.href = "../"`.
2. When the root SPA loads, **`src/App.jsx`** reads `localStorage.getItem("path")`, clears the key, and calls `history.replace(path)` to navigate React Router to the intended client route.
3. *(Legacy fallback note)* `public/index.html` also includes the `rafgraph/spa-github-pages` query-string restoration snippet (`/?/...`), while the corresponding script block in `404.html` is commented out in favor of the `localStorage` redirect.

### Data-Driven Project Registry
`src/Layout/Projects/index.jsx` exports `projectRoutes`, an object keyed by category (`School`, `Personal`, `Business`). This single structure drives two parts of the UI:
- **Sub-routing & SEO titles:** `Project()` maps every entry in `projectRoutes` to a `<Route>` wrapped with `<Helmet><title>{route.title} - {AUTHOR} - {SLOGAN}</title></Helmet>`, passing `title={route.title}` to the target component.
- **Navigation mega-menu:** `Header.jsx` imports `projectRoutes` and renders one column per category inside the Projects dropdown (`--project-menu-columns: 3` in `src/App.css`). Entries with `hidden: true` are omitted from visible menu items via the HTML `hidden` attribute while remaining routable.

---

## Styling & Theme System

- **CSS Custom Properties (`src/App.css`):** `:root` defines light-mode palette defaults (neumorphic light gray `#ecf0f3` surface, text colors, nav colors, shadows, and `--project-menu-columns`).
- **Neumorphic Surfaces (`src/Layout/Common/Neumorphic.css`):** Provides tactile soft-shadow surface classes (`neu-flat`, `neu-flat-hover-concave`, `neu-concave`, `neu-convex`, `neu-pressed`, `radius-scaled`) parameterized by `--neumorphic-tl` (top-left highlight) and `--neumorphic-br` (bottom-right shadow).
- **Dark Mode (`src/Layout/Common/Darkmode.jsx`):**
  - Persists user preference in `localStorage["darkmode"]` (`"true"` or `"false"`, defaulting to `"false"`).
  - Toggles the `.darkmode` class on `document.documentElement` and overrides `:root` CSS variables inline (`#1A1A1A` dark surfaces, adjusted neumorphic highlight/shadow alphas) when enabled, or clears inline overrides to fall back to `App.css` defaults in light mode.

---

## External Integrations

| Service | Where Used | Purpose |
| :--- | :--- | :--- |
| **GitHub REST API** | `src/Layout/Common/GithubCard.jsx` | Fetches live `stargazers_count`, `forks_count`, `description`, `language`, and fork `parent` from `https://api.github.com/repos/{user}/{repo}`. Maps language colors via `GithubColors.json`. |
| **Formspree** | `src/Layout/Contact.jsx` | Submits contact form entries via `useForm("mlealbay")` (`debug: true` automatically when `hostname === "localhost"`). |
| **Google Analytics 4** | `public/index.html` | Tracks page loads via `gtag.js` (`G-9XPS0HJQC3`), automatically enabling `debug_mode: true` on `localhost`. |
| **Icon CDNs** | `public/index.html` | Loads Google Material Icons stylesheet (`material-icons`) and FontAwesome Kit (`8cbe9a2bad.js`). |
| **Google reCAPTCHA** | `public/index.html` / `Contact.jsx` | `recaptcha/api.js` script is loaded in `index.html`; widget markup in `Contact.jsx` is currently commented out pending verification wiring. |

---

## Build & Deployment Pipeline

1. **Configuration (`.env`):**
   - `BUILD_PATH=docs` directs `react-scripts build` to emit production assets directly into `./docs` instead of `./build`.
   - `REACT_APP_AUTHOR` and `REACT_APP_SLOGAN` are interpolated into `%REACT_APP_*%` placeholders in `public/index.html` and `process.env.REACT_APP_*` in JSX at build time.
2. **Production Build (`package.json`):**
   - `npm run build` runs `react-scripts build && cp ./404.html ./docs/404.html && cp ./CNAME ./docs/CNAME` to ensure GitHub Pages retains custom domain binding (`www.ryankirkpatrick.net`) and SPA 404 redirection after Create React App cleans `docs/`.
3. **Continuous Integration (`.github/workflows/build.yml`):**
   - Runs on pushes and pull requests to `master` on `ubuntu-latest` with Node.js `16.x` (`npm ci`, `npm run build --if-present`, `npm test`).
   - Note: CI validates the build in an ephemeral runner; actual GitHub Pages updates occur when freshly built `docs/` artifacts are committed and pushed to `master`.
