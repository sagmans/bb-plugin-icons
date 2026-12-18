// bb-plugin-icons frontend entry.
//
// bb's composer model picker drops the iconTint it applies in the session
// list, so masked single-colour logos render gray there. An inline SVG with
// fixed fills ignores tint entirely, which makes every harness look the same
// on both surfaces. Codex has no tint anywhere, so its mark keeps inheriting
// the row colour. The artwork and brand colours live in src/marks.ts; this
// file only turns each table entry into a component and registers it.

import { definePluginApp } from "@get-bb/plugin-sdk/app";
import type { ComponentType } from "react";
import type { ProviderMark } from "./src/marks.ts";
import { PROVIDER_MARKS } from "./src/marks.ts";

/**
 * Provider kind bb uses for harness (agent) providers; the slot only replaces
 * icons of this kind, so other provider kinds keep their defaults.
 */
const PROVIDER_KIND_AGENT = "agent";

/**
 * Presentation-attribute floor for every mark's `<svg>`. bb sizes the icon box
 * with `min-width: max-content` and gives the mark `size-full` (100%). WebKit
 * cannot resolve that circular percentage and falls back to the 300px default
 * for replaced elements, which pushes the composer's model name to 0px on
 * mobile. Any explicit attribute breaks the cycle; the class still overrides
 * it, so every host size (14, 16, 24px) keeps working. This assumes the host
 * class sizes both axes, as bb's `size-*` classes do; a width-only class would
 * leave the mark 1px tall.
 */
const SVG_INTRINSIC_DIMENSION = 1;

/**
 * Builds the icon component for one mark. The slot accepts a component that
 * takes only `className`, so each mark is bound in through this factory.
 * Fills are passed through verbatim so the table stays the only place colours
 * live. aria-hidden because bb already labels the surrounding row.
 */
function createMarkIcon(mark: ProviderMark): ComponentType<{ className?: string }> {
  function MarkIcon({ className }: { className?: string }) {
    return (
      <svg
        viewBox={mark.viewBox}
        width={SVG_INTRINSIC_DIMENSION}
        height={SVG_INTRINSIC_DIMENSION}
        fill="none"
        className={className}
        aria-hidden="true"
      >
        {/* Index keys are safe: the path list is static artwork that never reorders. */}
        {mark.paths.map((path, index) => (
          <path
            key={index}
            d={path.d}
            fill={path.fill}
            fillOpacity={path.fillOpacity}
            fillRule={path.fillRule}
          />
        ))}
      </svg>
    );
  }
  // Named by provider id so React devtools show which harness mark rendered.
  MarkIcon.displayName = `MarkIcon(${mark.providerId})`;
  return MarkIcon;
}

/**
 * Built once at module load: stable component identities keep React from
 * remounting icons on every registration or re-render.
 */
const MARK_ICONS = PROVIDER_MARKS.map((mark) => ({
  providerId: mark.providerId,
  icon: createMarkIcon(mark),
}));

export default definePluginApp((app) => {
  for (const { providerId, icon } of MARK_ICONS) {
    app.slots.experimental_providerIcon({
      providerKind: PROVIDER_KIND_AGENT,
      providerId,
      icon,
    });
  }
});
