# Architecture Rules

- Tool logic lives under `tools/<tool-name>/`.
- UI shells may import tool public contracts, but not private worker internals.
- Presets must be data files, not hidden prompt text inside source code.
- Every AI-assisted feature needs a deterministic fallback.
- Every output needs machine-readable metadata and user-facing metadata.
- Every government preset must include `status`, `source_url`, and `verified_on`.
