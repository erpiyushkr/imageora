# avif

AVIF support depends heavily on browser decode and encode capabilities.

MVP behavior:

- Detect AVIF input support.
- Explain unsupported decode/encode paths clearly.
- Avoid promising AVIF output until the browser confirms it.
