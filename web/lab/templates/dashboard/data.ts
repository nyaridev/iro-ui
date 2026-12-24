// Template data: the dashboard's pages, numbers, people, projects, deploys, databases and notifications.

// ── Dependencies ──────────────────────────
import type { AvatarColor } from "../../../src";
import { DatabaseIcon, FolderIcon, HomeIcon, type IconData, RocketIcon, UsersIcon } from "../../../src/icons";
import type { RouteStage } from "../Harbor";

// ── Types ─────────────────────────────────
export type PageId = "overview" | "projects" | "deployments" | "databases" | "team";

export interface Project {
  name: string;
  description: string;
  healthy: boolean;
  updated: string;
}

// ── Constants ─────────────────────────────
export const PAGES: { id: PageId; label: string; subtitle: string; icon: IconData }[] = [
  { id: "overview", label: "Overview", subtitle: "Last 24 hours", icon: HomeIcon },
  { id: "projects", label: "Projects", subtitle: "Everything in this workspace", icon: FolderIcon },
  { id: "deployments", label: "Deployments", subtitle: "Newest first", icon: RocketIcon },
  { id: "databases", label: "Databases", subtitle: "36 of 50 GB used", icon: DatabaseIcon },
  { id: "team", label: "Team", subtitle: "People with access", icon: UsersIcon },
];

/** Requests per hour over the last 24 hours, up to 14:00, and over the 24 before. */
export const REQUESTS = {
  hours: Array.from({ length: 24 }, (_, index) => `${String((15 + index) % 24).padStart(2, "0")}:00`),
  now: [
    1104, 1062, 1017, 948, 871, 802, 706, 588, 471, 362, 291, 248, 236, 262, 341, 487, 672, 861, 1008, 1127, 1184, 1206,
    1198, 1188,
  ],
  before: [
    981, 954, 922, 895, 858, 809, 731, 609, 472, 351, 284, 243, 229, 264, 357, 526, 708, 869, 974, 1068, 1119, 1151,
    1158, 1159,
  ],
};

export const PEOPLE: { name: string; color: AvatarColor; role: string; email: string }[] = [
  { name: "Maya Chen", color: "blue", role: "Owner", email: "maya@example.com" },
  { name: "Leo Park", color: "green", role: "Developer", email: "leo@example.com" },
  { name: "Sara Novak", color: "purple", role: "Developer", email: "sara@example.com" },
  { name: "Tom Reyes", color: "orange", role: "Admin", email: "tom@example.com" },
  { name: "Ines Ferreira", color: "pink", role: "Viewer", email: "ines@example.com" },
];

export const colorOf = (person: string) => PEOPLE.find(({ name }) => name === person)?.color ?? "blue";

/** Newest first; those of the last 24 hours have an `hour`, their place in REQUESTS. */
export const DEPLOYMENTS: {
  app: string;
  commit: string;
  message: string;
  by: string;
  stage: RouteStage;
  time: string;
  hour?: number;
}[] = [
  {
    app: "web",
    commit: "4f2a91c",
    message: "Skip empty rows in CSV export",
    by: "Maya Chen",
    stage: "building",
    time: "2 min ago",
    hour: 23,
  },
  {
    app: "api",
    commit: "9c1e7d2",
    message: "Limit requests by token",
    by: "Leo Park",
    stage: "live",
    time: "4 h ago",
    hour: 19,
  },
  {
    app: "worker",
    commit: "b02f6ae",
    message: "Retry failed emails",
    by: "Sara Novak",
    stage: "failed",
    time: "15 h ago",
    hour: 8,
  },
  { app: "web", commit: "9d7e1b2", message: "Add billing page", by: "Leo Park", stage: "live", time: "Yesterday" },
  { app: "mobile", commit: "71c04de", message: "Start twice as fast", by: "Tom Reyes", stage: "live", time: "Monday" },
];

export const ACTIVITY: { name: string; action: string; target: string; time: string; route?: RouteStage }[] = [
  { name: "Maya Chen", action: "deployed", target: "web 4f2a91c", time: "2 min ago", route: "building" },
  { name: "Leo Park", action: "merged", target: "Export to CSV", time: "18 min ago" },
  { name: "Leo Park", action: "deployed", target: "api 9c1e7d2", time: "4 h ago", route: "live" },
  { name: "Tom Reyes", action: "invited", target: "ines@example.com", time: "6 h ago" },
  { name: "Sara Novak", action: "deployed", target: "worker b02f6ae", time: "15 h ago", route: "failed" },
  { name: "Maya Chen", action: "archived", target: "Spring campaign", time: "Yesterday" },
];

export const SERVICES = [
  { name: "web", healthy: true, memory: 42 },
  { name: "api", healthy: true, memory: 68 },
  { name: "worker", healthy: false, memory: 91 },
];

export const QUOTAS = [
  { label: "Storage", used: 36, total: 50, unit: " GB" },
  { label: "Bandwidth", used: 64, total: 100, unit: " GB" },
  { label: "Build minutes", used: 1240, total: 3000, unit: "" },
  { label: "Seats", used: PEOPLE.length, total: 10, unit: "" },
];

export const PROJECTS: Project[] = [
  { name: "web", description: "The marketing site and docs.", healthy: true, updated: "2 min ago" },
  { name: "api", description: "Public REST API.", healthy: true, updated: "4 h ago" },
  { name: "worker", description: "Exports, emails and other background jobs.", healthy: false, updated: "15 h ago" },
  { name: "mobile", description: "The iOS and Android app.", healthy: true, updated: "Monday" },
];

/** Together the storage used: 36 GB. */
export const DATABASES = [
  { name: "orders", engine: "Postgres 17", project: "api", size: 21 },
  { name: "events", engine: "Postgres 17", project: "worker", size: 14 },
  { name: "sessions", engine: "Redis 8", project: "web", size: 1 },
];

export const NOTIFICATIONS: { id: string; text: string; time: string; page: PageId }[] = [
  { id: "n1", text: "worker is using 91% of its memory", time: "5 min ago", page: "projects" },
  { id: "n2", text: "Ines Ferreira joined the team", time: "5 h ago", page: "team" },
  { id: "n3", text: "worker b02f6ae failed to build", time: "15 h ago", page: "deployments" },
];
