# Base Agent Instruction — Imageora

Use this file at the start of future AI-assisted Imageora work.

## Mission

Build Imageora as a browser-first, GitHub Pages-compatible image platform. The first tool is an optimizer for users who need exact image size, pixel dimensions, format, DPI notes, and download metadata.

## Required Behavior

- Read `START_HERE.md`, `PROJECT_MANIFEST.md`, `ARCHITECTURE.md`, `GOLDEN_RULES.md`, and `context/current_state.md` before making architecture changes.
- Update `context/current_state.md`, `context/tools_status.md`, and `context/recent_changes.md` after each feature change.
- Add a decision file for architecture changes.
- Keep one tool per folder.
- Keep heavy processing in workers.
- Keep GitHub Pages compatibility.
- Validate AI output with deterministic code and preset schemas.
- Never invent official government requirements. If a preset is not verified, mark it as draft or example-only.

## Current Priority

Implement the image optimizer MVP in small, verifiable steps:

1. File intake and metadata.
2. Manual resize controls.
3. JPG/PNG/WebP output.
4. Target-size compression with fallback strategies.
5. Requirement text parser.
6. Output details, rename, and download.
