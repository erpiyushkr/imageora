# tools/

Purpose

Holds one folder per independent tool. Each tool must be self-contained and follow the `tool_creation_prompt.md` template.

Responsibilities

- Expose a clear TypeScript public contract.
- Include worker entrypoint if heavy processing is required.

Rules

- One tool = one folder. No cross-tool imports.
