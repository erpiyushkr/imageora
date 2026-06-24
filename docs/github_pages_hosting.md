# GitHub Pages Hosting

Imageora is built for static hosting.

## Rules

- Use `next.config.ts` with `output: 'export'`.
- Do not use server routes, server actions, or runtime secrets.
- Browser image optimization must happen with Canvas, Web Workers, WebAssembly, or browser-native APIs.
- Any optional AI model must run locally in the browser or use a user-provided key that is never committed.

## Deployment

The GitHub Actions workflow in `.github/workflows/pages.yml` builds the static site and publishes `out/`.

For repository pages, set `GITHUB_PAGES=true` during build so the configured `basePath` and `assetPrefix` are applied.
