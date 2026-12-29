/** A one-letter word followed by a space, e.g. "w " or "i ". */
const ONE_LETTER_WORD = /(?<=^|[\s(„])([aiouwz]) /gi;

/**
 * Polish typesetting: a one-letter word never ends a line, so the space after it becomes non-breaking.
 * Walks through nested content and changes every string in it.
 */
export function bindShortWords<T>(value: T): T {
  if (typeof value === "string") return value.replace(ONE_LETTER_WORD, "$1\u00a0") as T;
  if (Array.isArray(value)) return value.map(bindShortWords) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, bindShortWords(entry)])) as T;
  }
  return value;
}
