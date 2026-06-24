# Imageora — AI-first Image Platform

Imageora is a browser-first image platform focused on practical image optimization, resizing, format conversion, and exam-form-ready outputs.

The current repository contains the product architecture, project memory, static Next.js shell, and the first tool scaffold for an image optimizer. It is designed to stay compatible with GitHub Pages, so the product cannot depend on private backend services or secret API keys.

Start here:

- `START_HERE.md` — onboarding for new contributors
- `PROJECT_MANIFEST.md` — the master brain of Imageora
- `ARCHITECTURE.md` — architecture, boundaries, and pipeline map
- `docs/product_pain_points.md` — user pain points and product opportunities
- `GOLDEN_RULES.md` and `DO_NOT_BREAK.md` — invariant rules

Folders of interest:

- `rules/` — governance and coding rules
- `context/` — project memory and current state
- `decisions/` — decision log system
- `prompts/` — prompt templates for agent-driven work
- `presets/` — verified presets, schemas, and project memory
- `tools/image-optimizer/` — first optimizer scaffold
- `workers/` — worker architecture notes

Development commands:

```bash
npm install
npm run dev
npm run build
```

The production build emits static files to `out/` for GitHub Pages.
