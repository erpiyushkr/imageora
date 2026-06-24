# 002 — Static Browser-first GitHub Pages

Title

Static Browser-first GitHub Pages

Problem

Imageora needs to be easy to host on GitHub Pages. A backend would add deployment complexity, secrets management, maintenance cost, and privacy risk.

Decision

The public application must be a static export. Core image processing runs in the browser using browser APIs, workers, and later approved static/WASM assets.

Reason

This keeps hosting free, simple, private by default, and aligned with the project goal.

Consequences

- Pros: easy deployment, no server bill, no required accounts, better privacy.
- Cons: browser memory and format support limit what the first version can process.
- Follow-up needed if a feature truly requires a backend.
