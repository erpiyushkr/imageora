# Product Pain Points — Image Optimizer Users

Imageora should win by solving boring, high-stress image tasks cleanly. The most important user is not only a designer; it is also a student, job applicant, office worker, or small business owner trying to satisfy a strict upload form.

## Common Pain Points

- Too many optimizer sites hide the actual task behind ads, popups, fake buttons, or download traps.
- Users often do not know whether the site changed width, height, file size, DPI, or format.
- Exam and government forms usually ask for exact constraints: pixel dimensions, min/max KB, format, DPI, photo/signature type, and sometimes background color.
- Generic compressors focus only on reducing KB and can destroy clarity needed for ID photos, signatures, scanned documents, or certificates.
- Some tools offer either sliders or text inputs, but not both.
- Users need predictable outputs: "under 50 KB, exactly 200 x 230 px, JPG" is different from "roughly compressed."
- Many tools fail without explaining why the target is impossible for a specific image.
- Users often paste requirements from a website and expect the tool to understand them.
- Format support is confusing: jpg, jpeg, png, webp, avif, heic, bmp, and gif do not have equal browser support.
- DPI is misunderstood. For most web forms pixel dimensions matter more than DPI, but forms still mention DPI.
- Users want to rename files before download, especially when uploading multiple documents.
- Batch users need consistent outputs and clear per-file success/failure status.
- Privacy matters. Sensitive documents should be processed locally when possible.
- Mobile users need controls that are precise without being tiny.
- Users need before/after metadata to trust the result.

## Product Responses

- Keep the first screen as the optimizer workspace.
- Provide manual inputs and sliders for every numeric setting.
- Show interpreted requirements before processing when text/AI parsing is used.
- Use multiple optimization strategies and automatic fallback.
- Show exact output metadata: format, bytes, KB, MB, width, height, DPI note, quality mode, and final filename.
- Preserve privacy by default with browser-side processing.
- Store presets as files with verification fields to reduce AI hallucination.
- Make every failure actionable: explain which constraint failed and suggest the closest achievable option.

## First MVP Scope

- Single and batch upload for common browser-supported image formats.
- Manual resize controls.
- Manual file-size target controls.
- JPG/PNG/WebP output paths.
- Strict exam-form mode.
- Requirement text parser with deterministic extraction.
- Preset schema and draft preset storage.
- Output details and rename-before-download.

## Later Scope

- Browser-side free model adapter for ambiguous requirement text.
- HEIC support if a static/WASM path is approved.
- Animated GIF preservation.
- OCR-assisted requirement extraction from screenshots.
- Zip download for batch outputs.
- Verified preset library for specific forms and exams.
