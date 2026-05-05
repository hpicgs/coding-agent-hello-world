# Agent Instructions

## Project overview

This repository is a didactic showcase of LLM-assisted software development for students in IT Systems Engineering. It contains a static web demo built with [three.js](https://threejs.org/) that renders an interactive 3D scene — a "visual hello world" for computer graphics.

The project itself is intentionally simple. Its primary teaching artifact is the *development process* and the conventions around it, not the application logic.

## Tech stack

- **Runtime**: browser-only, no server required
- **Renderer**: three.js (loaded via CDN import map, no build step)
- **Languages**: HTML5, ES Modules (JavaScript), CSS
- **Hosting**: GitHub Pages (deployed via GitHub Actions on push to `main`)

## Repository layout

```
src/          Static web application (index.html, main.js, style.css)
scripts/      Maintenance scripts (e.g. sync-llm-rules.sh)
.github/      GitHub Actions workflow + Copilot instructions
.cursor/      Cursor IDE rules
AGENTS.md     This file — canonical LLM instructions (tool-agnostic)
CLAUDE.md     Claude Code entry point (imports this file)
.cursorrules  Cursor legacy rules entry point
.windsurfrules Windsurf rules entry point
```

## Development conventions

- **No build step**: the `src/` directory is served directly. Do not introduce a bundler unless explicitly requested.
- **CDN imports**: three.js and its add-ons are loaded via an import map pointing to jsDelivr. Pin the version (`@x.y.z`) — never use `@latest`.
- **ES Modules only**: use `import`/`export`. No CommonJS, no global `THREE` variable.
- **No framework**: plain HTML, JS, CSS. No React, Vue, etc.
- **Comments**: write comments only when the *why* is non-obvious. Do not narrate what the code does.
- **File scope**: keep changes inside `src/` for application logic, `scripts/` for tooling, root for config/docs.

## Running locally

Open `src/index.html` directly in a browser, or serve `src/` with any static file server:

```bash
npx serve src
# or
python3 -m http.server 8080 --directory src
```

No installation required.

## Key constraints

- The demo must work offline once assets are cached (service worker is out of scope; CDN latency on first load is acceptable).
- Do not add npm dependencies or a `package.json` unless explicitly asked.
- Keep `src/main.js` focused on the three.js scene. If the file grows beyond ~150 lines, propose splitting before doing so.
