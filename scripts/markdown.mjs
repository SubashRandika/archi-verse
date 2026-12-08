/**
 * Escaping for the generated Markdown documents (export-module-text.mjs): module text is plain
 * text, so whatever Markdown would treat as markup has to be shown as it was written.
 *
 * In order: backslashes, backticks and asterisks; the start of an HTML tag or comment; the start
 * of an entity such as `&lt;`; underscores at the edge of a word (inside one they're harmless).
 */
const MARKUP =
  /[\\`*]|<(?=[a-zA-Z/!?])|&(?=#?[a-zA-Z0-9]+;)|(?<![\p{L}\p{N}])_|_(?![\p{L}\p{N}])/gu;

/** Plain text as Markdown that shows exactly that text. */
export function escapeMarkdown(text) {
  return text.replace(MARKUP, "\\$&");
}

/** Escapes every text in a module's locale, except the lines of code blocks. */
export function escapeProse(value) {
  if (typeof value === "string") return escapeMarkdown(value);
  if (Array.isArray(value)) return value.map(escapeProse);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, entry]) => [
      key,
      value.type === "code" && key === "lines" ? entry : escapeProse(entry),
    ]),
  );
}
