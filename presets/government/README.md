# Government Presets

Government and exam presets reduce hallucination only when they are treated as auditable data.

Rules:

- Use `status: "verified"` only when a source URL and verification date are recorded.
- Use `status: "draft"` when a human entered the requirement but it still needs checking.
- Use `status: "example-only"` for generic examples that must not be shown as official rules.
- Never invent agency-specific rules from model memory.
- Keep old presets instead of overwriting them silently when requirements change.
