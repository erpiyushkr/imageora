# Imageora Project Memory

This file stores stable user intent for future sessions.

## Product Intent

Build an image optimizer that can handle common image formats and help users satisfy exact upload requirements. The product should be especially useful for government and exam forms where users need specific file size, pixel dimensions, format, and sometimes DPI.

## User Experience Requirements

- Allow sliders and exact numeric inputs.
- Allow pasted requirement text.
- Interpret requirements with deterministic parsing and optional free browser-side AI.
- Automatically switch optimization strategies when one strategy fails.
- Show output size, dimensions, format, DPI note, strategy, and warnings.
- Let users rename before download.
- Keep the interface clean and low-ad, with no deceptive download buttons.

## Architecture Requirements

- Host fully on GitHub Pages.
- Keep processing browser-first.
- Use separate folders for features and formats.
- Keep code readable for new programmers.
- Store presets and previous project context in files.
- Update context files after meaningful changes.
