# png

PNG support should cover:

- Decode PNG files.
- Preserve transparency by default.
- Resize with canvas.
- Export PNG when exact transparency is required.

PNG compression is less predictable than JPEG/WebP in browser APIs. Later versions may add palette reduction or WASM encoders if needed.
