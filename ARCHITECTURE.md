# Architecture — Imageora

Imageora is a static, browser-first image platform. The first product surface is an image optimizer that helps users resize, compress, convert, rename, and download images with clear output details.

## Non-negotiables

- GitHub Pages compatible: no required server, database, cron job, or secret API key.
- TypeScript only for source code and tooling.
- Heavy image work runs in Web Workers where browser support allows it.
- One tool equals one folder under `tools/`.
- Tool folders own their feature logic. Shared UI may live in `src/`, but tool-specific logic must not leak into shared components.
- AI output must never be treated as truth until it is parsed, validated, and shown to the user.

## Product Modules

```text
src/
  app/                      Static Next.js app shell
  components/               Shared presentation components
  shared/                   Reusable UI-only helpers

tools/
  image-optimizer/
    inputs/                 File intake, validation, metadata sniffing
    formats/                Per-format handlers: jpg, png, webp, avif, gif
    sizing/                 Width, height, aspect ratio, pixel constraints
    dpi/                    DPI metadata strategy and user-facing warnings
    compression/            Optimization strategies and automatic fallback
    requirements-chat/      Requirement text parser and optional browser LLM adapter
    pipeline/               Ordered processing plan and failover orchestration
    output/                 Final metadata, rename rules, download packaging
    workers/                Tool-specific worker entrypoints
    tests/                  Tool-level tests

presets/
  schema/                   JSON schema for presets
  government/               Verified or draft government-form presets
  project-memory/           Stable AI-agent instructions and context
```

## Optimizer Pipeline

1. Intake image files through drag/drop or file picker.
2. Decode metadata: extension, MIME type, byte size, pixel width, pixel height, transparency, animation, EXIF orientation, and browser support.
3. Resolve requirements from manual controls, preset selection, or pasted requirement text.
4. Build a processing plan with deterministic rules.
5. Try the primary strategy.
6. If output misses target size, pixel limits, or format constraints, switch strategy automatically.
7. Return the best valid output with exact metadata.
8. Let the user rename before downloading.

## Supported Format Policy

The product should accept many extensions, but browser support is not equal for every format. The architecture separates intake from encoding so unsupported or partially supported formats can show a useful explanation instead of failing silently.

- JPEG/JPG: resize, compress, convert, strip metadata where browser APIs allow.
- PNG: resize, transparency preservation, palette/re-encode strategy later.
- WebP: resize, compress, convert when browser encoder supports it.
- AVIF: support depends on browser decode/encode availability.
- GIF: first milestone treats animated GIF carefully; preserving animation likely needs a later WASM-based decision.
- Unknown formats: validate and explain support status before processing.

## Requirement Chat

The requirement chat is a parser, not a magic authority. It should follow this order:

1. Normalize pasted text.
2. Extract explicit values with deterministic rules: width, height, max/min KB, format, DPI, background, aspect ratio, and naming hints.
3. Match against verified presets when a source is known.
4. Ask an optional browser-side free model only for ambiguous text.
5. Validate the model result against the preset schema.
6. Show the interpreted requirement to the user before applying it.

Because GitHub Pages cannot protect API keys, hosted cloud LLM APIs are not part of the required architecture.

## UI Structure

The first screen should be the optimizer workspace, not a marketing landing page. Expected panels:

- File intake and queue.
- Requirement controls with sliders and manual inputs.
- Requirement chat/paste box.
- Strategy/mode selector: balanced, smallest size, highest quality, strict exam form.
- Output preview and exact output metadata.
- Rename and download controls.

## GitHub Pages

Next.js must use static export. The build should not depend on server-only routes, server actions, image optimization APIs, or runtime environment secrets.
