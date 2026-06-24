# 004 — Requirement Chat and Preset Memory

Title

Requirement Chat and Preset Memory

Problem

Users may paste messy government-form requirements. AI can help interpret them, but AI may hallucinate exact values or official rules.

Decision

Requirement chat must use deterministic extraction first, optional browser-side AI second, and schema validation always. Official-looking presets must live in data files with source and verification fields.

Reason

This gives users convenience without letting model output silently decide upload rules.

Consequences

- Pros: safer AI use, reusable presets, auditable changes.
- Cons: verified preset library requires maintenance.
