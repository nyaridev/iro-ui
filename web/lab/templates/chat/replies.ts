// Template data: what the fake assistant says, by what it was asked.

// ── Types ─────────────────────────────────
export interface Reply {
  text: string;
  /** Shown under the text once it's whole. */
  code?: { title: string; language: string; code: string };
}

// ── Constants ─────────────────────────────
const DIFF = `@@ -40,3 +40,4 @@ export function writeRows(rows: Row[]) {
-  return rows.map(line).join("\\n");
+  const filled = rows.filter((row) => row.some((field) => field !== ""));
+  return filled.map(line).join("\\n");`;

const GENERAL: Reply = {
  text: "Rows are now skipped when every field is empty, and the new test covers a file with blank lines at the end. The export keeps rows that have at least one value, so nothing you entered goes missing.",
};

const ASKED: Record<string, Reply> = {
  "Show me the diff": {
    text: "One line in the export changed: rows with no values are left out before they're written.",
    code: { title: "src/export.ts", language: "diff", code: DIFF },
  },
  "Also check the import": {
    text: "The import skips blank rows already, but it adds one of its own at the end of each file since 2.4. The export leaves it out now, so nothing needs to change there.",
  },
};

export const SUGGESTIONS = Object.keys(ASKED);

/** What closes the first request, once the tests ran or weren't allowed to. */
export const TESTED: Reply = {
  text: "All 13 tests pass, the new one for blank rows too. The export no longer writes empty lines.",
};
export const NOT_TESTED: Reply = {
  text: "I left the tests out. The fix and its test are in place; run pnpm test export before you merge.",
};
export const TEST_OUTPUT = " ✓ src/export.test.ts (13 tests)\nTests  13 passed (13)";

// ── Public API ────────────────────────────
export const replyTo = (question: string): Reply => ASKED[question] ?? GENERAL;
