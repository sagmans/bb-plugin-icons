// Release gate for the marks table. It runs without React or the SDK so a bad
// edit to artwork or colors fails in seconds, before any bb build or screenshot.

import { PROVIDER_MARKS, type ProviderMark } from "../src/marks.ts";

// The intended roster: adding a harness to marks.ts must also add its id here,
// so an accidental removal or typo cannot pass silently.
const EXPECTED_IDS = [
  "claude-code",
  "codex",
  "acp-opencode",
  "pi",
  "acp-deepseek-harness",
] as const;
const PI_ID = "pi";
const EXPECTED_PI_FILLS = ["#F09082", "#4D9ABF", "#F1BE58"] as const;
// Four numbers (min-x, min-y, width, height); negatives and decimals occur in real marks.
const VIEWBOX_PATTERN = /^\s*-?\d+(\.\d+)?(\s+-?\d+(\.\d+)?){3}\s*$/;
// Literal hex or the surface text color only; anything else could pull remote or
// themed-away colors. The keyword is written out rather than imported so a bad edit to
// brand-colors.ts cannot widen the gate it is checked against.
const FILL_PATTERN = /^(#[0-9A-Fa-f]{6}|currentColor)$/;
const URL_REFERENCE = "url(";
const FILL_RULES: readonly string[] = ["evenodd", "nonzero"];

/** Returns the first problem found in one mark, or null when it is sound. */
function firstProblem(mark: ProviderMark): string | null {
  if (!VIEWBOX_PATTERN.test(mark.viewBox)) {
    return `viewBox "${mark.viewBox}" is not 4 numbers`;
  }
  if (mark.paths.length === 0) return "no paths";
  for (const [index, path] of mark.paths.entries()) {
    if (path.d.trim() === "") return `path ${index} has empty d`;
    // Deliberately overlaps the hex pattern below so a url() reference gets its
    // own failure message instead of a generic "not allowed".
    if (path.fill.includes(URL_REFERENCE)) return `path ${index} fill references url()`;
    if (!FILL_PATTERN.test(path.fill)) return `path ${index} fill "${path.fill}" is not allowed`;
    if (path.fillOpacity !== undefined && !(path.fillOpacity >= 0 && path.fillOpacity <= 1)) {
      return `path ${index} fillOpacity ${path.fillOpacity} is outside 0..1`;
    }
    if (path.fillRule !== undefined && !FILL_RULES.includes(path.fillRule)) {
      return `path ${index} fillRule "${path.fillRule}" is not evenodd or nonzero`;
    }
  }
  if (mark.providerId === PI_ID) {
    const fills = mark.paths.map((path) => path.fill);
    if (JSON.stringify(fills) !== JSON.stringify(EXPECTED_PI_FILLS)) {
      return `pi fills ${JSON.stringify(fills)} differ from the official logo`;
    }
  }
  return null;
}

const failures: string[] = [];
const ids = PROVIDER_MARKS.map((mark) => mark.providerId);

if (new Set(ids).size !== ids.length) failures.push(`duplicate ids: ${ids.join(", ")}`);
if (JSON.stringify(ids) !== JSON.stringify(EXPECTED_IDS)) {
  failures.push(`ids ${JSON.stringify(ids)} differ from ${JSON.stringify(EXPECTED_IDS)}`);
}

for (const mark of PROVIDER_MARKS) {
  const problem = firstProblem(mark);
  if (problem) failures.push(`${mark.providerId}: ${problem}`);
  else console.log(`PASS ${mark.providerId}`);
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`);
  process.exitCode = 1;
}
