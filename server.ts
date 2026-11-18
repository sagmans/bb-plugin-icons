// bb-plugin-icons backend entry.
//
// bb requires every plugin to declare a server entry. All behaviour lives in
// app.tsx (the provider-icon override), so the backend intentionally does nothing.
import type { BbPluginApi } from "@get-bb/plugin-sdk";

export default function iconsPlugin(_bb: BbPluginApi): void {}
