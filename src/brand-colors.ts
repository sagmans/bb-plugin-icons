// Fixed brand colors for the harness marks. They are constants, not theme
// tokens, so a mark looks the same in every bb theme and matches what the
// vendor ships.

/** bb's own session-list `iconTint` for Claude Code; reused so both surfaces agree. */
export const CLAUDE_ORANGE = "#D97757";

/** bb's own session-list `iconTint` for opencode; fixed so the picker matches the list. */
export const OPENCODE_BLUE = "#2563EB";

/** Coral block of the official Pi logo (pi.dev/logo.svg); the logo is multi-color by design. */
export const PI_CORAL = "#F09082";

/** Blue block of the official Pi logo (pi.dev/logo.svg); fixed to keep the logo recognizable. */
export const PI_BLUE = "#4D9ABF";

/** Yellow block of the official Pi logo (pi.dev/logo.svg); fixed to keep the logo recognizable. */
export const PI_YELLOW = "#F1BE58";

/** DeepSeek Harness (DSH) client brand blue; fixed so the whale matches the DSH app. */
export const DEEPSEEK_BLUE = "#4D6BFE";

/**
 * Codex is monochrome in the vendor's own branding and bb gives it no tint, so
 * it takes the text color of the surface it sits on. That keeps it identical
 * to bb's own Codex glyph in every row state and theme.
 */
export const SURFACE_TEXT = "currentColor";
