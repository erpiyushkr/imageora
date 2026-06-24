# Browser Model Policy

Imageora may use free browser-side models later, but the app must work without them.

Allowed model approaches:

- Deterministic parser only.
- Optional browser model loaded from static assets or a public CDN.
- Optional user-provided key only if it is stored locally by the user and never committed.

Not allowed by default:

- Required cloud LLM API.
- Secret keys in GitHub Pages code.
- Model output applied without schema validation.

Candidate future adapters:

- WebLLM-style local browser models.
- Transformers.js-style small extraction models.
- Browser built-in AI APIs if they become stable and available.
