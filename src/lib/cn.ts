/** Tiny className joiner — avoids pulling in a dependency for one function. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Font class for a certification name: monospace for exam codes ("AZ-104", "ISACA CISA", "AWS SAA-C03"),
 * the normal face for spelled-out names ("Claude Certified Architect (CCAR-F)", "AI Governance V5").
 */
export function certNameFont(name: string): string {
  return /[a-z]/.test(name) ? "font-display" : "font-mono";
}
