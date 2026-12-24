// Template data: Landing page. The demo deploy's stops and log, the branches and releases the tools show, prices and
// questions.

// ── Dependencies ──────────────────────────
import type { TerminalLine } from "../../../src";

// ── Constants ─────────────────────────────
/** The demo's stops: what each says once it's reached, and until then. */
export const STOPS = [
  { name: "Commit", detail: "4f2a91c", waiting: "Waiting for a push" },
  { name: "Build", detail: "37 seconds", waiting: "Installs, builds, tests" },
  { name: "Live", detail: "fra1, iad1, sin1", waiting: "Three regions at once" },
];

/** What the log says at each stop. */
export const LOG: TerminalLine[][] = [
  [{ text: "git push origin main", kind: "command" }, "4f2a91c Skip empty rows in CSV export"],
  ["✓ 1,284 modules transformed.", { text: "✓ 28 tests passed", kind: "success" }],
  ["fra1 ✓  iad1 ✓  sin1 ✓", { text: "Live at https://harbor-web.example.com", kind: "success" }],
];

export const BRANCHES = [
  { name: "feat/dark-mode", url: "dark-mode.harbor-web.example.com" },
  { name: "fix/export-rows", url: "export-rows.harbor-web.example.com" },
];

export const RELEASES = [
  { id: "418", title: "Skip empty rows in CSV export", when: "4 min ago" },
  { id: "416", title: "Add billing page", when: "Yesterday" },
  { id: "412", title: "Faster first paint", when: "Mon" },
];

/** Prices in dollars per person a month. */
export const PLANS = [
  {
    name: "Skiff",
    price: 0,
    about: "For a side project",
    has: ["1 person", "3 projects", "300 build minutes"],
  },
  {
    name: "Team",
    price: 12,
    about: "For a small team that ships daily",
    has: ["Up to 25 people", "Unlimited projects", "3,000 build minutes", "Database backups"],
  },
  {
    name: "Fleet",
    price: 29,
    about: "For several teams under one roof",
    has: ["Any number of people", "Single sign-on", "10,000 build minutes", "A person to call"],
  },
];

export const QUESTIONS = [
  {
    value: "git",
    title: "Which Git hosts work?",
    content: "GitHub, GitLab and any server Harbor can reach over SSH. You pick the branch that goes live.",
  },
  {
    value: "down",
    title: "What happens when a build fails?",
    content: "Nothing changes for your visitors. The release before it stays live, and you get the log by email.",
  },
  {
    value: "leave",
    title: "Can we leave?",
    content: "Any time. Your code stays in your repository, and databases export as plain SQL.",
  },
];
