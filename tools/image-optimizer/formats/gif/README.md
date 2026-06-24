# gif

GIF support needs careful handling.

MVP behavior:

- Detect GIF files.
- Warn when an animated GIF would be flattened.
- Support first-frame optimization only if the user confirms.

Preserving animation likely requires a later static/WASM encoder decision.
