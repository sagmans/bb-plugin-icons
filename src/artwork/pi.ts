// Pi logo, Pi project (pi.dev); the site states no license for the logo.
// Source: https://pi.dev/logo.svg
// Trademark of its owner; used only to identify the provider in bb.
// Copied: 2026-11-18.
// Path data and brand fills live together so a mark is one reviewable unit.

import { PI_BLUE, PI_CORAL, PI_YELLOW } from "../brand-colors.ts";
import type { MarkPath } from "../types.ts";

/**
 * Deliberate crop of the source's `0 0 800 800` canvas to the art's bounds,
 * so Pi fills its slot like the other marks and matches bb's own Pi glyph
 * framing. The path data stays in source coordinates, so it needs no edit.
 */
export const PI_VIEWBOX = "100 100 600 600";

/** Geometry plus fills, ordered back to front as in the source artwork. */
export const PI_PATHS: readonly MarkPath[] = [
  {
    d: "M165.29 165.29H517.36V400H400V282.65H165.29Z",
    fill: PI_CORAL,
  },
  {
    d: "M165.29 282.65H282.65V400H400V517.36H282.65V634.72H165.29Z",
    fill: PI_BLUE,
  },
  {
    d: "M517.36 400H634.72V634.72H517.36Z",
    fill: PI_YELLOW,
  },
];
