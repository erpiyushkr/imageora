# requirements-chat

Purpose: turn pasted requirement text into validated optimizer settings.

Example user input:

```text
Upload photo in JPG format, 200 x 230 pixels, size 20 KB to 50 KB.
```

Pipeline:

1. Normalize text.
2. Extract exact values with deterministic rules.
3. Match preset files when possible.
4. Use optional browser-side model only for ambiguous language.
5. Validate against preset schema.
6. Show interpreted values before processing.

No cloud model key should be required because the app is hosted on GitHub Pages.
