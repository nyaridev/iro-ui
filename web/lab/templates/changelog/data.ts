// Template data: Changelog. What changed in Harbor, release by release, newest first. A text's code sits between backticks.

// ── Types ─────────────────────────────────
export type Kind = "new" | "better" | "fixed";
export type Part =
  "Billing" | "Builds" | "Command line" | "Dashboard" | "Databases" | "Domains" | "Live sites" | "Previews";

export interface Change {
  id: string;
  kind: Kind;
  part: Part;
  title: string;
  text?: string;
  /** The built preview that shows it, for the big ones. */
  shows?: "compare" | "builds" | "comments" | "logs";
}

export interface Release {
  /** A Thursday, as YYYY-MM-DD. */
  date: string;
  changes: Change[];
}

// ── Constants ─────────────────────────────
/** The reader's last visit: what came out after it is unread. */
export const LAST_VISIT = "2026-11-06";

export const KINDS: { value: Kind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "better", label: "Better" },
  { value: "fixed", label: "Fixed" },
];

export const PARTS: Part[] = [
  "Billing",
  "Builds",
  "Command line",
  "Dashboard",
  "Databases",
  "Domains",
  "Live sites",
  "Previews",
];

export const RELEASES: Release[] = [
  {
    date: "2026-11-19",
    changes: [
      {
        id: "compare-rollback",
        kind: "new",
        part: "Live sites",
        title: "See what a rollback puts back",
        text: "Rollback now opens with both releases on top of each other. Drag the handle across the page to see what visitors get, then decide.",
        shows: "compare",
      },
      {
        id: "logs-redeploy",
        kind: "better",
        part: "Command line",
        title: "`harbor logs` keeps following through a redeploy",
      },
      {
        id: "slash-address",
        kind: "fixed",
        part: "Previews",
        title: "Branches with several slashes in their name get an address that opens",
      },
    ],
  },
  {
    date: "2026-11-12",
    changes: [
      {
        id: "minutes-warning",
        kind: "better",
        part: "Billing",
        title: "A warning before build minutes run out",
        text: "Owners get an email at 80 % of the plan's minutes and another at the limit. Extra minutes can be turned off under Settings, Billing.",
      },
      {
        id: "old-deployments",
        kind: "fixed",
        part: "Dashboard",
        title: "The list of deployments can no longer fall behind",
        text: "It reads from the main database now. On 12 November it showed deployments 40 minutes old.",
      },
      {
        id: "env-spaces",
        kind: "fixed",
        part: "Command line",
        title: "`harbor env set` keeps spaces at the end of a value",
      },
    ],
  },
  {
    date: "2026-11-05",
    changes: [
      {
        id: "skip-unchanged",
        kind: "better",
        part: "Builds",
        title: "Builds skip what didn't change",
        text: "Harbor keeps the packages, the compiled files and the test results of your last build, and only does what your push touched. Our own site went from 82 seconds to 37.",
        shows: "builds",
      },
      {
        id: "build-in",
        kind: "new",
        part: "Command line",
        title: "Pick where a build runs with `--build-in`",
        text: "For when one region is busy: `harbor deploy --build-in fra1`. The site still goes live everywhere.",
      },
      {
        id: "dark-log",
        kind: "fixed",
        part: "Dashboard",
        title: "Red text in a build log is readable in the dark theme",
      },
    ],
  },
  {
    date: "2026-10-29",
    changes: [
      {
        id: "spare-database",
        kind: "better",
        part: "Databases",
        title: "A spare takes over within a minute when a database's machine fails",
        text: "We switch one over every week to be sure. Before this, it could take a quarter of an hour.",
      },
      { id: "sql-export", kind: "new", part: "Databases", title: "Export a single table as SQL or CSV" },
    ],
  },
  {
    date: "2026-10-22",
    changes: [
      {
        id: "follow-logs",
        kind: "new",
        part: "Command line",
        title: "Follow a live site's log from your terminal",
        text: "`harbor logs --live` prints each request as it happens, from every region at once. Add `--only errors` to leave out what went well.",
        shows: "logs",
      },
      {
        id: "retry-build",
        kind: "better",
        part: "Builds",
        title: "A build that fails on a dropped download tries again by itself",
      },
    ],
  },
  {
    date: "2026-10-15",
    changes: [
      {
        id: "next-region",
        kind: "better",
        part: "Live sites",
        title: "Visitors go to the next closest region when theirs can't be reached",
        text: "Singapore was cut off for 6 minutes on 14 October. From now on those visitors would land in Frankfurt.",
      },
      { id: "invoice-names", kind: "better", part: "Billing", title: "Invoices list extra minutes by project" },
    ],
  },
  {
    date: "2026-10-08",
    changes: [
      {
        id: "renew-early",
        kind: "fixed",
        part: "Domains",
        title: "Certificates renew 30 days ahead, whatever the domain's length",
        text: "Very long names failed to renew, and 11 domains ran out this morning. You now get an email when a renewal fails twice.",
      },
      {
        id: "wildcard",
        kind: "new",
        part: "Domains",
        title: "One record covers every subdomain, like `*.shop.example.com`",
      },
    ],
  },
  {
    date: "2026-10-01",
    changes: [
      {
        id: "comments",
        kind: "new",
        part: "Previews",
        title: "Comments on the page itself",
        text: "Open a branch's address, press C and click what you mean. The comment stays on that spot through later pushes, and closes when the branch is merged.",
        shows: "comments",
      },
      { id: "preview-password", kind: "new", part: "Previews", title: "Put a password on a branch's address" },
      {
        id: "faster-list",
        kind: "better",
        part: "Dashboard",
        title: "Projects with over 1,000 deployments open in under a second",
      },
    ],
  },
  {
    date: "2026-09-24",
    changes: [
      {
        id: "gitlab-order",
        kind: "fixed",
        part: "Builds",
        title: "Pushes that GitLab reports late are built in the order they were made",
      },
      {
        id: "node-24",
        kind: "better",
        part: "Builds",
        title: "New projects build on Node 24",
        text: "Projects you have keep their version. Change it with `engines` in `package.json`.",
      },
    ],
  },
  {
    date: "2026-09-10",
    changes: [
      {
        id: "frankfurt-room",
        kind: "better",
        part: "Live sites",
        title: "Frankfurt has twice the room for busy days",
      },
      { id: "copy-env", kind: "new", part: "Dashboard", title: "Copy a project's variables from live to preview" },
      {
        id: "dark-dashboard",
        kind: "new",
        part: "Dashboard",
        title: "A dark theme that follows your system's setting",
      },
    ],
  },
  {
    date: "2026-08-27",
    changes: [
      { id: "roles", kind: "new", part: "Dashboard", title: "Roles: who may deploy live, and who only sees" },
      {
        id: "backup-restore",
        kind: "better",
        part: "Databases",
        title: "Restore a backup into a new database, beside the one in use",
      },
      {
        id: "windows-paths",
        kind: "fixed",
        part: "Command line",
        title: "`harbor link` works from folders with spaces on Windows",
      },
    ],
  },
];
