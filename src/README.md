# src/

Purpose

Holds the frontend application (Next.js App Router) and presentation-layer scaffolding for Imageora.

Responsibilities

- Provide app-level layouts and routing.
- Contain shared UI components and hooks.
- Host types used across the frontend.

Rules

- No business logic or tool implementations here. Use `tools/` for tool-specific code.
- Keep components presentational and testable.

Dependencies

- Next.js App Router, React, Tailwind CSS, shadcn/ui, Zustand (when enabled).

Style guide

- Geist font, light theme, blue primary, white surfaces, soft shadows, rounded cards, checkerboard preview background.

