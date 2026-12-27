/**
 * Splits a text at the exact names of the scene's parts. Case matters: "Orders service" is a
 * part, "the orders service" is a figure of speech. Only whole words count, and a hyphen joins
 * words (the part "CDN" is not in "CDN-Cache-Control").
 */
export function splitNames(text: string, names: readonly string[]): string[] {
  if (names.length === 0) return [text];
  const alternatives = [...names]
    // Longest first, so "Orders service #1" wins over "Orders service".
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  return text
    .split(new RegExp(`(?<![\\p{L}\\p{N}-])(${alternatives})(?![\\p{L}\\p{N}-])`, "u"))
    .filter(Boolean);
}
