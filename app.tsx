// bb-plugin-icons frontend entry.
//
// bb's composer model picker drops the iconTint it applies in the session
// list, so masked single-colour logos render gray there. An inline SVG with
// fixed fills ignores tint entirely, which makes every harness look the same
// on both surfaces. Codex has no tint anywhere, so its mark keeps inheriting
// the row colour. The artwork and brand colours live in src/marks.ts; this
// file only turns each table entry into a component and registers it.
import type { ComponentType } from "react";
import { definePluginApp } from "@get-bb/plugin-sdk/app";
import { PROVIDER_MARKS } from "./src/marks.ts";
import type { ProviderMark } from "./src/marks.ts";

/**
 * Provider kind bb uses for harness (agent) providers; the slot only replaces
 * icons of this kind, so other provider kinds keep their defaults.
 */
const PROVIDER_KIND_AGENT = "agent";

/**
 * Builds the icon component for one mark. The slot accepts a component that
 * takes only `className`, so each mark is bound in through this factory.
 * Fills are passed through verbatim so the table stays the only place colours
 * live. aria-hidden because bb already labels the surrounding row.
 */
function createMarkIcon(mark: ProviderMark): ComponentType<{ className?: string }> {
  function MarkIcon({ className }: { className?: string }) {
    return (
      <svg viewBox={mark.viewBox} fill="none" className={className} aria-hidden="true">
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
