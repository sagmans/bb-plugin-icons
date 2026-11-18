# bb-plugin-icons

Draws the official agent-harness logos in official brand colors (Codex follows
the theme text color), so bb's session list and composer model picker look the
same.

Harnesses covered:

- Claude Code
- Codex
- opencode
- Pi
- DeepSeek Harness

## Requirements

- bb 0.49 or later.
- Node 22.18 or later (`npm run smoke` relies on native type stripping).

## Development

- `npm run typecheck` runs the TypeScript check.
- `npm run build` builds the plugin with `bb plugin build`.
- `npm run smoke` runs the smoke script.
- `scripts/setup-hooks` enables the repository git hooks. It sets the local
  `core.hooksPath`, so run it once per clone.
