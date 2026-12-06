// What SyntaxEditor's `insert` puts at the cursor, so a prompt's tags stay comma separated (ported from BlomboUI).

/** The text to insert between `before` and `after`: "a" + "b" → ", b"; "a," + "b" → " b"; "a" + "b" + " c" → ", b, ". */
export function joinAtCursor(before: string, text: string, after: string): string {
  const t = text.trim().replace(/^,\s*|,\s*$/g, "");
  if (!t) return "";
  const lead = before.trim() === "" ? "" : /,\s*$/.test(before) ? (/\s$/.test(before) ? "" : " ") : ", ";
  const trail = after.trim() !== "" && !/^\s*,/.test(after) ? ", " : "";
  return `${lead}${t}${trail}`;
}
