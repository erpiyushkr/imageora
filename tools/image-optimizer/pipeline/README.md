# pipeline

The pipeline coordinates the optimizer without hiding decisions from users.

Order:

1. Intake metadata.
2. Resolve requirements.
3. Create processing plan.
4. Execute strategy.
5. Validate output.
6. Try fallback strategy if needed.
7. Return metadata, warnings, and downloadable output.

The pipeline should be testable with small fixture images and mocked format encoders.
