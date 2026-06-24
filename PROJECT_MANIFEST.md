# Project Manifest — Imageora

Project Name: Imageora

Mission

Everything Your Images Need.

Architecture Summary

- Browser-first, worker-based heavy processing.
- One tool per folder, modular design.
- TypeScript-only codebase.
- GitHub Pages static export.
- Deterministic requirement parsing before optional browser-side AI.

Hosting Strategy

- GitHub Pages for the full public application. No server-side routes without a decision file.

Tech Stack

- TypeScript
- Next.js
- Tailwind CSS
- Web Workers and OffscreenCanvas
- Canvas API
- GitHub Pages

Folder Structure

- `src/` — Next.js static app and shared presentation components.
- `tools/` — one folder per independent tool.
- `tools/image-optimizer/` — optimizer scaffold and module boundaries.
- `presets/` — schemas, verified presets, and project memory.
- `models/` — browser-side model policy and adapters.
- `workers/` — worker architecture notes.
- `context/` — current state, tool status, recent changes, project summary.
- `decisions/` — architecture decision records.
- `docs/` — product and hosting notes.
- `prompts/` — reusable agent instructions.
- `sessions/` — dated work logs.
- `rules/` — invariant rules.

Current Phase

Phase 1 — Foundation

Completed

- Governance and rulebooks
- Decision log scaffolding
- Prompt templates and session system
- Static app/tooling scaffold
- Image optimizer architecture
- Preset schema and memory scaffold

Pending

- Implement real image decode/encode pipeline
- Implement requirement parser
- Implement worker runtime
- Add test fixtures and browser verification

Rules & Golden Rules

Refer to `GOLDEN_RULES.md` and `rules/` for the authoritative rule set.
