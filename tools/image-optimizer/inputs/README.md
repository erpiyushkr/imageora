# inputs

Responsibilities:

- Accept `File` objects from upload, drag/drop, or paste.
- Validate size and browser support before processing.
- Detect extension and MIME type separately.
- Read pixel dimensions without mutating the image.
- Record warnings for unsupported animation, transparency, or metadata.

Important: this folder should not compress or resize. It only prepares trustworthy input metadata.
