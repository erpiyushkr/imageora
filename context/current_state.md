# Current State

Date: 2026-06-24

Imageora has a foundation repository, static Next.js app shell, architecture documentation, and the first optimizer tool scaffold.

Current branch: `feature/compress-tool`

Current product focus:

- Build a browser-first image optimizer.
- Support strict image requirements for exam and government forms.
- Keep the site deployable to GitHub Pages.
- Store project memory and presets in repository files.

Pause note:

- The user asked to save all work and stop on 2026-06-24. Resume from `context/resume_here.md`.

Important constraints:

- No required backend.
- No secret LLM keys in frontend code.
- AI parsing must be validated before applying settings.
- Tool code should stay modular and readable for new programmers.
