// Template data: Docs. Harbor's guides, each a list of blocks. `code` between backticks in a text becomes code.

// ── Types ─────────────────────────────────
export type Block =
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "code"; code: string; title: string; language: string; highlight?: number[] }
  | { kind: "note"; title: string; text: string; tone?: "info" | "warning" }
  | { kind: "table"; head: string[]; rows: string[][] };

export interface Guide {
  id: string;
  section: string;
  title: string;
  lead: string;
  blocks: Block[];
}

// ── Public API ────────────────────────────
export const GUIDES: Guide[] = [
  {
    id: "first-deploy",
    section: "Get started",
    title: "Your first deploy",
    lead: "Connect a repository and put it online. It takes about five minutes.",
    blocks: [
      { kind: "heading", text: "Connect a repository" },
      {
        kind: "list",
        ordered: true,
        items: [
          "Open New project and pick your Git host.",
          "Choose the repository and the branch that goes live, usually `main`.",
          "Press Deploy. Harbor finds the framework and builds it.",
        ],
      },
      { kind: "heading", text: "Or use the command line" },
      { kind: "text", text: "The same thing from the project's folder. `harbor link` remembers your answers." },
      {
        kind: "code",
        title: "Terminal",
        language: "bash",
        code: "pnpm add -g harbor-cli\nharbor link\nharbor deploy --live",
      },
      { kind: "heading", text: "What happens next" },
      {
        kind: "text",
        text: "Every push to the live branch deploys again. Pushes to other branches get an address of their own, so nothing reaches your visitors until you merge.",
      },
    ],
  },
  {
    id: "build-settings",
    section: "Get started",
    title: "Build settings",
    lead: "Harbor guesses how to build your project. A small file says it for sure.",
    blocks: [
      { kind: "heading", text: "Add harbor.json" },
      { kind: "text", text: "Put it beside `package.json`. Everything in it is optional." },
      {
        kind: "code",
        title: "harbor.json",
        language: "json",
        highlight: [3, 4],
        code: '{\n  "install": "pnpm install --frozen-lockfile",\n  "build": "pnpm build",\n  "output": "dist",\n  "regions": ["fra1", "iad1", "sin1"]\n}',
      },
      { kind: "heading", text: "What each setting does" },
      {
        kind: "table",
        head: ["Setting", "What it does", "Left out"],
        rows: [
          ["`install`", "Gets the dependencies", "Read from the lockfile"],
          ["`build`", "Makes the site", "The `build` script"],
          ["`output`", "The folder that goes online", "`dist`, `build` or `out`"],
          ["`regions`", "Where it runs", "The one closest to you"],
        ],
      },
      { kind: "heading", text: "Skip a build" },
      { kind: "text", text: "Put `[skip deploy]` in the commit message. The push is kept, and nothing is built." },
    ],
  },
  {
    id: "variables",
    section: "Run it",
    title: "Environment variables",
    lead: "Keep keys and addresses out of the code, with different values for live and preview.",
    blocks: [
      { kind: "heading", text: "Set a variable" },
      { kind: "text", text: "In the project's Environment tab, or from the command line:" },
      {
        kind: "code",
        title: "Terminal",
        language: "bash",
        code: "harbor env set DATABASE_URL --live\nharbor env set DATABASE_URL --preview",
      },
      {
        kind: "note",
        tone: "warning",
        title: "Values apply to the next deploy",
        text: "The one that's live keeps the values it was built with. Redeploy to use the new ones.",
      },
      { kind: "heading", text: "Use it on your computer" },
      { kind: "text", text: "`harbor env pull` writes the preview values to `.env.local`. Keep that file out of Git." },
      { kind: "heading", text: "In the browser" },
      {
        kind: "text",
        text: "Only names that start with `PUBLIC_` reach the browser, where anyone can read them. Everything else stays on the server.",
      },
    ],
  },
  {
    id: "roll-back",
    section: "Run it",
    title: "Roll back a release",
    lead: "Put an earlier release live again. Nothing is rebuilt, so it takes a second.",
    blocks: [
      { kind: "heading", text: "Pick the release" },
      {
        kind: "list",
        ordered: true,
        items: ["Open Deployments.", "Find the last one that worked.", "Press Rollback. Visitors get it right away."],
      },
      { kind: "heading", text: "What doesn't roll back" },
      {
        kind: "note",
        title: "Databases stay as they are",
        text: "If the release changed your tables, undo that with a migration of its own.",
      },
      { kind: "heading", text: "Go forward again" },
      { kind: "text", text: "Fix the problem and push. The new release goes live as usual and ends the rollback." },
    ],
  },
  {
    id: "domains",
    section: "Run it",
    title: "Your own domain",
    lead: "Point a domain you own at a project. The certificate comes by itself.",
    blocks: [
      { kind: "heading", text: "Add the domain" },
      { kind: "text", text: "Type it under Domains, then add the record Harbor shows where you bought it:" },
      {
        kind: "table",
        head: ["Type", "Name", "Value"],
        rows: [
          ["`A`", "`@`", "`203.0.113.10`"],
          ["`CNAME`", "`www`", "`route.harbor.example`"],
        ],
      },
      { kind: "heading", text: "How long it takes" },
      { kind: "text", text: "Usually a few minutes, sometimes a day. The Domains page says when it has arrived." },
    ],
  },
];
