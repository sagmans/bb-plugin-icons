Keep provider icons consistent and colorful across bb's sidebar session list
and composer model picker instead of letting masked icons render gray inside
the picker.

## What you get

- **Consistent brand marks:** Registers inline brand-colored SVG icons for
  Claude Code, opencode, Pi, and DeepSeek Harness, plus a row-tinted monochrome
  mark for Codex that adapts cleanly to light and dark themes.
- **Unified picker and sidebar:** Both the session list and the composer model
  picker render the exact same mark for each supported provider.
- **Zero network or storage:** Inline SVG path data lives inside the plugin
  bundle with no runtime requests or state.

## How it works

Registers provider icons through bb's `experimental_providerIcon` frontend slot
for provider IDs `claude-code`, `codex`, `acp-opencode`, `pi`, and
`acp-deepseek-harness`. Third-party marks are trademarks of their respective
owners and are documented in `THIRD_PARTY_NOTICES.md`.

## Requirements

- bb `0.49` or later (`@get-bb/plugin-sdk` `0.6.132` or later).
- If you previously used `dsh-icon`, run `bb plugin disable dsh-icon` and
  `bb plugin reload icons` so `icons` draws the DeepSeek Harness whale.
