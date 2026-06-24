# workers

Tool-specific workers live here.

Responsibilities:

- Run expensive decode, resize, and encode work off the main thread.
- Report progress for batch jobs.
- Return structured success and failure results.

The UI should never rely on worker internals. It should communicate through public optimizer contracts.
