# tools/

Purpose

Holds one folder per independent tool. Each tool must be self-contained and follow the Imageora architecture rules.

Responsibilities

- Expose a clear TypeScript public contract.
- Include worker entrypoint if heavy processing is required.
- Keep feature folders readable for new contributors.

Rules

- One tool = one folder. No cross-tool imports.
- Tool-specific logic stays inside the tool folder.
- Shared UI belongs in `src/`, not inside a tool.

Current tools:

- `image-optimizer/` — browser-first optimizer scaffold.
