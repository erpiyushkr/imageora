# jpg

JPEG/JPG support should cover:

- Decode browser-supported JPEG files.
- Apply EXIF orientation where available.
- Export lossy JPEG with adjustable quality.
- Strip metadata unless a future decision preserves it.
- Use a solid background when source transparency must be flattened.

Primary strategy: canvas export with quality binary search for target size.
