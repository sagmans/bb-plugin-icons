// opencode mark, opencode project (opencode.ai), as shipped inside bb.
// Source: bb built-in provider-acp/icons/opencode.svg
// License: none stated; bb bundles this file.
// Trademark of its owner; used only to identify the provider in bb.
// Copied: 2026-11-18.
// Path data and brand fills live together so a mark is one reviewable unit.

import { OPENCODE_BLUE } from "../brand-colors.ts";
import type { MarkPath } from "../types.ts";

/** Canvas the path data was authored on; the renderer must reuse it as-is. */
export const OPENCODE_VIEWBOX = "-72 -42 384 384";

/** Geometry plus fills, ordered back to front as in the source artwork. */
export const OPENCODE_PATHS: readonly MarkPath[] = [
  {
    d: "M180 240H60V120H180V240Z",
    fill: OPENCODE_BLUE,
    fillOpacity: 0.45,
  },
  {
    d: "M180 60H60V240H180V60ZM240 300H0V0H240V300Z",
    fill: OPENCODE_BLUE,
  },
];
