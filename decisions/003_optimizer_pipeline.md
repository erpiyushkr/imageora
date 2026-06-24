# 003 — Image Optimizer Pipeline

Title

Image Optimizer Pipeline

Problem

Users need exact outputs, not just "compressed" images. A single compression pass may fail strict file-size, pixel, or format requirements.

Decision

The optimizer uses an explicit pipeline: intake, metadata, requirement resolution, plan creation, strategy execution, fallback, validation, output metadata, rename, and download.

Reason

An explicit pipeline makes automatic fallback understandable and testable.

Consequences

- Pros: cleaner code, easier tests, better user feedback.
- Cons: more upfront structure than a one-function compressor.
