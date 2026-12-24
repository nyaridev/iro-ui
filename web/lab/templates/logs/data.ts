// Logs template data: an hour of harbor-web's log lines, half of it already there and half still to stream in. Every
// line is worked out from its request's number, so the sequence is the same each time. Release #418 goes live at 14:04
// and breaks most exports from then on.

// ── Constants ─────────────────────────────
const SECOND = 1000;
const MINUTE = 60 * SECOND;

/** When the screen opens, how far back it looks, and when the made-up stream runs out. */
export const NOW = Date.UTC(2026, 10, 9, 14, 8, 0);
export const WINDOW = 30 * MINUTE;
export const STREAM_END = NOW + WINDOW;
/** A bar of the histogram. */
export const BUCKET = 30 * SECOND;

export const DEPLOY = {
  id: "418",
  at: Date.UTC(2026, 10, 9, 14, 4, 0),
  commit: "4f2a91c",
  title: "Skip empty rows in CSV export",
  author: "Maya Chen",
};

export const LEVELS = [
  { id: "error", label: "Error" },
  { id: "warn", label: "Warning" },
  { id: "info", label: "Info" },
  { id: "debug", label: "Debug" },
] as const;

export const SERVICES = ["web", "api", "worker"] as const;
export const REGIONS = ["fra1", "iad1", "sin1"] as const;

export const CRASH = "TypeError: Cannot read properties of null (reading 'map')";
export const CRASH_AT = "src/export.ts:42";
export const TRACE = `${CRASH}
    at writeRows (src/export.ts:42:23)
    at exportOrders (src/export.ts:18:16)
    at handle (src/routes/orders.ts:96:11)
    at dispatch (node_modules/hono/dist/compose.js:29:23)
    at processTicksAndRejections (node:internal/process/task_queues:95:5)`;

export const SAVED: SavedSearch[] = [
  { name: "Failed exports", text: "export", levels: ["error"], services: ["web", "api", "worker"] },
  { name: "Slow queries", text: "slow query", levels: ["warn"], services: ["api"] },
  { name: "Refused sign-ins", text: "sign-in", levels: ["warn"], services: ["web", "api", "worker"] },
];

/** How often each page is asked for, out of 100. */
const ROUTES = [
  { method: "GET", path: "/search", share: 36, table: "products_search" },
  { method: "GET", path: "/orders", share: 24, table: "orders_by_customer" },
  { method: "POST", path: "/login", share: 15, table: "users_by_email" },
  { method: "GET", path: "/files", share: 11, table: "files_by_folder" },
  { method: "GET", path: "/billing", share: 6, table: "invoices_by_account" },
  { method: "POST", path: "/orders/export", share: 8, table: "orders_by_customer" },
];
const EXPORT = ROUTES[ROUTES.length - 1];

const JOBS = [
  { name: "send-email", done: "Sent 3 emails" },
  { name: "resize-image", done: "Resized 4 images" },
  { name: "sync-stock", done: "Updated 128 stock levels" },
  { name: "invoice-pdf", done: "Wrote invoice-2026-1109.pdf" },
];

/** What ran before and after #418; the api and the worker weren't part of it. */
const RELEASES = { before: "9d7e1b2", api: "9c1e7d2", worker: "71d0c4e" };

/** A chance for a visitor: with half of them taken, 1,200 an hour, as the dashboard counts them. */
const EVERY = 1.5 * SECOND;

// ── Types ─────────────────────────────────
export type Level = (typeof LEVELS)[number]["id"];
export type Service = (typeof SERVICES)[number];

export interface LogLine {
  id: string;
  at: number;
  level: Level;
  service: Service;
  region: (typeof REGIONS)[number];
  message: string;
  /** The request or job the line belongs to; its lines share it. */
  request: string;
  release: string;
  customer?: string;
  /** The request's own line has these. */
  method?: string;
  path?: string;
  status?: number;
  took?: number;
  /** One of the crash the last release brought. */
  crash?: boolean;
  /** What the search looks through, in lower case. */
  text: string;
}

export interface Search {
  text: string;
  levels: Level[];
  services: Service[];
}

export interface SavedSearch extends Search {
  name: string;
}

// ── Private helpers ───────────────────────
/** A fixed number from 0 to 1 for a request and a question about it. */
function pick(request: number, question: number): number {
  let hash = Math.imul(request + 1, 0x9e3779b1) ^ Math.imul(question + 7, 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d);
  hash = Math.imul(hash ^ (hash >>> 12), 0x297a2d39);
  return ((hash ^ (hash >>> 15)) >>> 0) / 2 ** 32;
}

const hex = (request: number, salt: number) =>
  Math.floor(pick(request, salt) * 0xffffff)
    .toString(16)
    .padStart(6, "0");

function routeOf(request: number, broken: boolean) {
  // People whose export failed press the button again.
  if (broken && pick(request, 9) < 0.14) return EXPORT;
  const drawn = pick(request, 1) * 100;
  let sum = 0;
  for (const route of ROUTES) {
    sum += route.share;
    if (drawn < sum) return route;
  }
  return ROUTES[0];
}

const spaced = (value: number) => value.toLocaleString("en-US");

type Draft = Pick<LogLine, "level" | "service" | "message"> & Partial<LogLine> & { after: number };

/** Every line one visitor's request leaves, in order. */
function requestLines(request: number, start: number): Draft[] {
  const broken = start >= DEPLOY.at;
  const { method, path, table } = routeOf(request, broken);
  const slow = pick(request, 2) < 0.035;
  const query = Math.round(slow ? 900 + pick(request, 3) * 700 : 8 + pick(request, 3) * 50);
  const api = query + Math.round(12 + pick(request, 4) * 60);
  const total = api + Math.round(18 + pick(request, 5) * 70);
  const rows = Math.round(pick(request, 6) * 48);

  const lines: Draft[] = [
    slow
      ? { after: query, level: "warn", service: "api", message: `Slow query: ${table} took ${spaced(query)} ms` }
      : { after: query, level: "debug", service: "api", message: `Query ${table}, ${rows} rows in ${query} ms` },
  ];
  const answer = (service: Service, after: number, status: number, at: string): Draft => ({
    after,
    level: status >= 500 ? "error" : status >= 400 ? "warn" : "info",
    service,
    method,
    path: at,
    status,
    took: after,
    message: `${method} ${at} ${status} in ${spaced(after)} ms`,
  });

  if (path === "/login" && pick(request, 7) < 0.16) {
    lines.push({ after: api, level: "warn", service: "api", message: "Sign-in refused: wrong password" });
    lines.push(answer("web", total, 401, path));
    return lines;
  }
  lines.push(answer("api", api, 200, `/v1${path === "/orders/export" ? "/orders" : path}`));
  if (path === "/orders/export") {
    const count = 40 + Math.round(pick(request, 8) * 900);
    lines.push({ after: api + 4, level: "info", service: "web", message: `Export started, ${count} orders` });
    if (broken && pick(request, 10) < 0.75) {
      lines.push({ after: api + 11, level: "error", service: "web", message: CRASH, crash: true });
      lines.push(answer("web", total, 500, path));
      return lines;
    }
  }
  lines.push(answer("web", total, 200, path));
  return lines;
}

/** The background jobs: one for every fourth visitor, and the worker's memory every few minutes. */
function jobLines(request: number): Draft[] {
  if (request % 60 === 44) return [{ after: 0, level: "warn", service: "worker", message: "Memory at 91% of 512 MB" }];
  if (request % 4 !== 1) return [];
  const job = JOBS[Math.floor(pick(request, 20) * JOBS.length)];
  const took = 180 + Math.round(pick(request, 21) * 1400);
  return [
    { after: 0, level: "debug", service: "worker", message: `Job ${job.name} started` },
    { after: took, level: "info", service: "worker", message: `${job.done} in ${spaced(took)} ms`, took },
  ];
}

/** Puts a request's lines on the clock and fills in what they share. */
function place(drafts: Draft[], start: number, request: number, id: string): LogLine[] {
  const region = REGIONS[pick(request, 30) < 0.5 ? 0 : pick(request, 30) < 0.82 ? 1 : 2];
  const customer = id.startsWith("req") ? `org_${2000 + Math.floor(pick(request, 31) * 640)}` : undefined;
  return drafts.map(({ after, ...draft }, index) => {
    const at = start + after;
    const release =
      draft.service === "web" ? (start >= DEPLOY.at ? DEPLOY.commit : RELEASES.before) : RELEASES[draft.service];
    const text = [draft.message, draft.crash && CRASH_AT, draft.service, region, id, customer, release]
      .join(" ")
      .toLowerCase();
    return { ...draft, id: `${id}-${index}`, at, region, customer, request: id, release, text };
  });
}

function build(): LogLine[] {
  const from = NOW - WINDOW;
  const lines: LogLine[] = [];
  for (let request = 0; from + request * EVERY < STREAM_END; request++) {
    // Visitors come in waves; every other chance is taken on average.
    if (pick(request, 50) > 0.5 + 0.2 * Math.sin(request / 83) + 0.12 * Math.sin(request / 23)) continue;
    const start = from + request * EVERY + Math.round(pick(request, 0) * 1200);
    lines.push(...place(requestLines(request, start), start, request, `req_${hex(request, 40)}`));
    lines.push(...place(jobLines(request), start + 700, request, `job_${hex(request, 41)}`));
  }
  for (const [index, region] of REGIONS.entries()) {
    const message = `Release ${DEPLOY.commit} (#${DEPLOY.id}) is live in ${region}`;
    const [line] = place([{ after: index * 420, level: "info", service: "web", message }], DEPLOY.at, 0, "deploy_418");
    lines.push({ ...line, id: `deploy_418-${region}`, region, text: `${message} web`.toLowerCase() });
  }
  return lines.sort((a, b) => a.at - b.at);
}

// ── Public API ────────────────────────────
/** Every line of the hour, oldest first. */
export const LINES = build();

/** The first line at or after a moment, as a place in LINES. */
export function placeOf(at: number): number {
  let low = 0;
  let high = LINES.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (LINES[middle].at < at) low = middle + 1;
    else high = middle;
  }
  return low;
}

/** 14:08:02, with the thousandths when asked. */
export function clock(at: number, precise = false): string {
  return new Date(at).toISOString().slice(11, precise ? 23 : 19);
}
