# dpi

DPI is metadata, while most online forms validate pixel dimensions and file size. Imageora should show that distinction clearly.

Responsibilities:

- Parse DPI when available.
- Preserve or write DPI only where the chosen browser/static encoder supports it.
- Show a user-facing warning when DPI cannot be guaranteed.
- Never fake confidence about DPI metadata.
