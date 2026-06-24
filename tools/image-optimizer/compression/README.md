# compression

Responsibilities:

- Select an initial strategy from user mode and requirements.
- Try quality binary search for lossy outputs.
- Fall back to dimension reduction only when requirements allow it.
- Convert format only when allowed.
- Validate final bytes against min/max targets.
- Return the closest output and a clear warning when exact targets are impossible.

Strategy examples:

- `jpeg-quality-search`
- `webp-quality-search`
- `resize-then-quality-search`
- `png-reencode`
- `format-conversion`
