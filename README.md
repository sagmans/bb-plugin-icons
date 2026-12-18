# bb-plugin-icons

Draws the official agent-harness logos in official brand colors (Codex follows
the row text color), so bb's session list and composer model picker look the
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

- `npm run lint` checks formatting, TypeScript/JS/SVG lint rules, and shell
  scripts.
- `npm run typecheck` runs the TypeScript check.
- `npm run build` builds the plugin with `bb plugin build`.
- `npm run smoke` runs the smoke script.
- `npm run check` runs the full local and pre-push verification suite.
- `scripts/setup-hooks` enables the repository git hooks. It sets the local
  `core.hooksPath`, so run it once per clone. Install `gitleaks`,
  `markdownlint-cli2`, `osv-scanner`, `semgrep`, `lizard`, `shellcheck`, and
  `shfmt`. Every check must pass before pushing; never bypass hooks with
  `--no-verify`.

## How it works

bb's composer picker does not apply the `iconTint` that the session list
uses. Masked logos render gray there. The plugin registers an inline SVG with
fixed fills through `experimental_providerIcon`. Both surfaces draw the same
mark. Codex has no tint in bb, so its mark keeps the row color.

| Provider id | Mark | Colors |
| --- | --- | --- |
| `claude-code` | Claude Code | `#D97757` |
| `codex` | Codex | `currentColor` |
| `acp-opencode` | opencode | `#2563EB` |
| `pi` | Pi | `#F09082`, `#4D9ABF`, `#F1BE58` |
| `acp-deepseek-harness` | DeepSeek Harness | `#4D6BFE` |

Codex uses `currentColor` because its brand mark is monochrome and bb gives it
no tint. It takes the text color of each row, as bb's own Codex glyph does.

## Adding a harness

1. Get the provider id from `bb provider list`. A wrong id matches no
   provider, so bb keeps drawing its own glyph and shows no error.
2. Add one artwork file in `src/artwork/`. Start it with a header that names
   the source, the owner, and the trademark status.
3. Add the color constants to `src/brand-colors.ts`.
4. Add one entry to `PROVIDER_MARKS` in `src/marks.ts`.
5. Add the id to `EXPECTED_IDS` in `scripts/smoke.ts`, at the same position
   as in `PROVIDER_MARKS`. The smoke check compares the two lists in order.
6. Add a row to `THIRD_PARTY_NOTICES.md`, and add the harness to the list and
   the color table in this README.
7. Run `npm run typecheck`, `npm run smoke`, and `npm run build`.
8. Run `bb plugin reload icons`.

## Sources and licenses

The plugin code is licensed under MIT (see [LICENSE](LICENSE)). Each file in
`src/artwork/` names its source and owner in its header, and
`THIRD_PARTY_NOTICES.md` lists every mark. The marks are trademarks of their
owners and are used only to identify providers. The DeepSeek whale is
MIT-licensed, and the notice holds the license text.

## Install and replacing dsh-icon

Install a versioned release directly from GitHub with bb:

```sh
bb plugin install git:https://github.com/sagmans/bb-plugin-icons.git@^0.1.0
```

Or install from a local clone for development:

```sh
bb plugin install <path-to-clone>
```

This plugin also draws the DeepSeek Harness whale. When two plugins claim the
same provider id, bb loads plugins in id order, keeps the first claim, and
logs a warning for the other.
`dsh-icon` sorts before `icons`. To use this plugin for the whale, disable
`dsh-icon` and reload:

```sh
bb plugin disable dsh-icon
bb plugin reload icons
```

Antigravity has its own plugin. This plugin does not cover it.
