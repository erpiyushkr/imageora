# 001 — TypeScript Only

Title

TypeScript Only

Problem

Using multiple languages increases cognitive load, reduces type-safety, and complicates search and AI-based automation across the codebase.

Decision

All source code in the repository must be TypeScript. This includes workers, shared types, and tooling. No other languages for core implementation are allowed without a follow-up decision.

Reason

Type safety at scale reduces bugs, improves IDE and AI assistance, and makes the project discoverable via symbol search.

Consequences

- Pros: Predictable developer experience, better toolchain integration, safer refactors.
- Cons: Some implementation options (e.g., certain libraries) may need type wrappers.
