// The single table that maps a provider id to its official mark. It is pure
// data so app.tsx renders every surface (session list, model picker) from one
// source and the smoke script can validate it without React or the SDK.

import { CLAUDE_PATHS, CLAUDE_VIEWBOX } from "./artwork/claude.ts";
import { DEEPSEEK_PATHS, DEEPSEEK_VIEWBOX } from "./artwork/deepseek.ts";
import { OPENAI_PATHS, OPENAI_VIEWBOX } from "./artwork/openai.ts";
import { OPENCODE_PATHS, OPENCODE_VIEWBOX } from "./artwork/opencode.ts";
import { PI_PATHS, PI_VIEWBOX } from "./artwork/pi.ts";
import type { ProviderMark } from "./types.ts";

// Re-exported so renderers import the whole contract from one module.
export type { MarkPath, ProviderMark } from "./types.ts";

/**
 * Official marks for every harness bb should draw in brand colors. One table
 * keeps the session list and the composer model picker identical. Adding a
 * harness takes one artwork file, one entry here, and one id in the smoke
 * roster (scripts/smoke.ts).
 */
export const PROVIDER_MARKS: readonly ProviderMark[] = [
  {
    providerId: "claude-code",
    label: "Claude Code",
    viewBox: CLAUDE_VIEWBOX,
    paths: CLAUDE_PATHS,
  },
  {
    providerId: "codex",
    label: "Codex",
    viewBox: OPENAI_VIEWBOX,
    paths: OPENAI_PATHS,
  },
  {
    providerId: "acp-opencode",
    label: "opencode",
    viewBox: OPENCODE_VIEWBOX,
    paths: OPENCODE_PATHS,
  },
  {
    providerId: "pi",
    label: "Pi",
    viewBox: PI_VIEWBOX,
    paths: PI_PATHS,
  },
  {
    providerId: "acp-deepseek-harness",
    label: "DeepSeek Harness",
    viewBox: DEEPSEEK_VIEWBOX,
    paths: DEEPSEEK_PATHS,
  },
];
