/** Tiny className joiner — avoids pulling in a dependency for one function. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Font class for a certification name in headings and card titles. Always the display face:
 * mixing a monospace exam code into a heading looked uneven (design review, December 2026).
 * Monospace stays reserved for small labels (hero chips, "Popular" codes).
 */
export function certNameFont(_name: string): string {
  return "font-display";
}
