# GOLDEN RULES

1. Never trust AI memory. Project memory must live inside files.
2. Every feature must update `context/current_state.md`, `context/tools_status.md`, and `context/recent_changes.md`.
3. Architecture changes must create a `decisions/` entry.
4. One tool = one folder. No cross-tool imports.
5. No backend unless explicitly approved by a decision file.
6. GitHub Pages compatibility mandatory for docs and marketing.
7. TypeScript only. Heavy tasks must use workers.
8. No secret API keys in browser code.
9. AI can suggest requirements, but deterministic validators decide what is applied.
10. Government-form presets must record source and verification status.
