<!-- GitHub Copilot instructions — canonical source is AGENTS.md -->

This repository is a didactic showcase of LLM-assisted development. Read AGENTS.md for the full project context, conventions, and constraints before suggesting changes.

Key rules:
- No build step, no npm, no bundler. three.js comes from a CDN import map.
- ES Modules only. No CommonJS, no global THREE variable.
- Application code lives in src/. Do not scatter files outside that directory.
- Comments only when the WHY is non-obvious.
