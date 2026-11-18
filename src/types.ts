// Shared shapes for the marks table. They live apart from marks.ts so artwork
// files can import them without a cycle (marks.ts imports the artwork).

/** One filled shape; optional fields exist only where the source artwork needs them. */
export interface MarkPath {
  readonly d: string;
  readonly fill: string;
  readonly fillOpacity?: number;
  readonly fillRule?: "evenodd" | "nonzero";
}

/** Everything a renderer needs to draw one harness without knowing its brand. */
export interface ProviderMark {
  /** bb provider id the mark replaces; must match bb's registry exactly. */
  readonly providerId: string;
  /** Provider name for people reading the table; bb renders its own visible label. */
  readonly label: string;
  readonly viewBox: string;
  readonly paths: readonly MarkPath[];
}
