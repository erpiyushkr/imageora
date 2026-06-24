# image-optimizer

Purpose: optimize images for exact user requirements such as file size, pixel dimensions, format, and form-upload constraints.

## Folder Map

- `inputs/` — file intake, validation, MIME/extension checks, metadata reads.
- `formats/` — per-format decode/encode policies.
- `sizing/` — width, height, aspect ratio, maximum pixels, and exact canvas sizing.
- `dpi/` — DPI metadata policy and user-facing explanations.
- `compression/` — strategy selection, quality search, and fallback.
- `requirements-chat/` — pasted requirement parser and optional browser model adapter.
- `pipeline/` — orchestration and validation flow.
- `output/` — output metadata, filename generation, and download contracts.
- `workers/` — tool-specific worker entrypoints.
- `tests/` — tool tests and fixtures.

## Processing Modes

- `balanced` — good quality with moderate file-size reduction.
- `smallest` — prioritize target file size.
- `quality` — preserve visual quality.
- `strict-form` — satisfy explicit form constraints before visual preference.

## First Implementation Order

1. Metadata-only upload.
2. Manual resize.
3. JPG export.
4. Target-size quality search.
5. PNG/WebP support.
6. Requirement parser.
7. Batch output.
