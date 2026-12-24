// Template data: Status page. Harbor's services, what went wrong in the last 90 days, the trouble in progress as each new
// check finds it, and planned work. Times are UTC; the page shows them in the reader's own zone.

// ── Types ─────────────────────────────────
export type ServiceId = "sites" | "previews" | "builds" | "pushes" | "databases" | "domains" | "dashboard";
/** `late` still worked, only slower; `down` didn't. */
export type Trouble = "late" | "down";

export interface Update {
  at: string;
  /** What we were doing about it. */
  stage: "Looking into it" | "Found it" | "Fixing it" | "Watching it" | "Fixed";
  text: string;
}

export interface Incident {
  id: string;
  title: string;
  from: string;
  /** Minutes it lasted, or has so far. */
  minutes: number;
  kind: Trouble;
  services: ServiceId[];
  updates: Update[];
}

export interface PlannedWork {
  id: string;
  title: string;
  from: string;
  to: string;
  where: string;
  /** What a customer notices. */
  notice: string;
}

/** What the page knows after one more check. */
export interface Check {
  at: string;
  incident: Incident;
  /** What a customer notices right now. */
  notice: string;
  /** Builds still wait, so a way round it helps. */
  waits: boolean;
}

// ── Constants ─────────────────────────────
export const DAYS = 90;
/** The first of the 90 days; the last is today, 24 November 2026. */
export const FIRST_DAY = "2026-08-27T00:00:00Z";

export const SERVICES: { id: ServiceId; name: string }[] = [
  { id: "sites", name: "Live sites" },
  { id: "previews", name: "Previews" },
  { id: "builds", name: "Builds" },
  { id: "pushes", name: "Git pushes" },
  { id: "databases", name: "Databases" },
  { id: "domains", name: "Domains and certificates" },
  { id: "dashboard", name: "Dashboard and API" },
];

const UPDATES: Update[] = [
  {
    at: "2026-11-24T14:20:00Z",
    stage: "Fixing it",
    text: "14 of the 22 machines run the old disk image again. The wait is down from 19 minutes to 6.",
  },
  {
    at: "2026-11-24T13:31:00Z",
    stage: "Found it",
    text: "A new disk image left the build machines in Singapore refusing work. We stopped it before Frankfurt and Virginia.",
  },
  {
    at: "2026-11-24T13:14:00Z",
    stage: "Looking into it",
    text: "Builds in Singapore wait far longer than usual before they start.",
  },
];

const BUILDS_LATE: Incident = {
  id: "builds-singapore",
  title: "Builds in Singapore start late",
  from: "2026-11-24T13:08:00Z",
  minutes: 88,
  kind: "late",
  services: ["builds"],
  updates: UPDATES,
};

const WATCHING: Update = {
  at: "2026-11-24T14:56:00Z",
  stage: "Watching it",
  text: "All 22 machines are back and nothing is waiting. We're keeping an eye on it for half an hour.",
};

const OVER: Update = {
  at: "2026-11-24T15:30:00Z",
  stage: "Fixed",
  text: "Builds have started within 20 seconds for half an hour. Every build that waited has run. New disk images now go to one machine for a day before the rest.",
};

/** The trouble in progress, one step further with each check. */
export const CHECKS: Check[] = [
  {
    at: "2026-11-24T14:36:00Z",
    incident: BUILDS_LATE,
    notice:
      "A build in Singapore waits about 6 minutes before it starts, against 20 seconds on a normal day. No builds are lost.",
    waits: true,
  },
  {
    at: "2026-11-24T14:58:00Z",
    incident: {
      ...BUILDS_LATE,
      title: "Builds in Singapore start on time again",
      minutes: 108,
      updates: [WATCHING, ...UPDATES],
    },
    notice: "Nothing, for the last few minutes. A build in Singapore starts within 20 seconds, as it should.",
    waits: false,
  },
  {
    at: "2026-11-24T15:32:00Z",
    notice: "Nothing",
    waits: false,
    incident: {
      ...BUILDS_LATE,
      title: "Builds in Singapore started late",
      minutes: 108,
      updates: [OVER, WATCHING, ...UPDATES],
    },
  },
];

export const PAST: Incident[] = [
  {
    id: "dashboard-old",
    title: "The dashboard showed old deployments",
    from: "2026-11-12T08:40:00Z",
    minutes: 35,
    kind: "late",
    services: ["dashboard"],
    updates: [
      {
        at: "2026-11-12T09:15:00Z",
        stage: "Fixed",
        text: "The dashboard reads from the main database again and the lists are current. Deploys themselves were never held up.",
      },
      {
        at: "2026-11-12T08:52:00Z",
        stage: "Found it",
        text: "The copy of the database that the dashboard reads from fell 40 minutes behind after a long export.",
      },
    ],
  },
  {
    id: "databases-virginia",
    title: "Databases in Virginia couldn't be reached",
    from: "2026-10-29T17:22:00Z",
    minutes: 17,
    kind: "down",
    services: ["databases"],
    updates: [
      {
        at: "2026-10-29T17:39:00Z",
        stage: "Fixed",
        text: "A second machine took over and every database answers. No data was lost. The switch should take under a minute, and now it does: we test it each week.",
      },
      {
        at: "2026-10-29T17:27:00Z",
        stage: "Looking into it",
        text: "Sites that use a database in Virginia answer with errors. Sites without one are fine.",
      },
    ],
  },
  {
    id: "sites-singapore",
    title: "Sites in Singapore couldn't be reached",
    from: "2026-10-14T03:05:00Z",
    minutes: 6,
    kind: "down",
    services: ["sites", "previews"],
    updates: [
      {
        at: "2026-10-14T03:40:00Z",
        stage: "Fixed",
        text: "Our network provider in Singapore lost a link for 6 minutes. Visitors there now go to Frankfurt when that happens.",
      },
    ],
  },
  {
    id: "certificates",
    title: "11 domains had an expired certificate",
    from: "2026-10-08T06:00:00Z",
    minutes: 26,
    kind: "down",
    services: ["domains"],
    updates: [
      {
        at: "2026-10-08T06:26:00Z",
        stage: "Fixed",
        text: "All 11 domains have a new certificate, and we've written to their owners. Certificates now renew 30 days ahead instead of 7.",
      },
      {
        at: "2026-10-08T06:09:00Z",
        stage: "Found it",
        text: "Renewal failed for domains with a very long name, and nobody was told.",
      },
    ],
  },
  {
    id: "gitlab-late",
    title: "Pushes from GitLab arrived late",
    from: "2026-09-21T11:10:00Z",
    minutes: 140,
    kind: "late",
    services: ["pushes"],
    updates: [
      {
        at: "2026-09-21T13:30:00Z",
        stage: "Fixed",
        text: "GitLab has caught up, and every push has been built in the order it was made.",
      },
      {
        at: "2026-09-21T11:28:00Z",
        stage: "Found it",
        text: "GitLab tells us about pushes up to 25 minutes late. GitHub and your own servers aren't affected.",
      },
    ],
  },
  {
    id: "sites-frankfurt",
    title: "Sites in Frankfurt answered slowly",
    from: "2026-09-03T19:48:00Z",
    minutes: 22,
    kind: "late",
    services: ["sites"],
    updates: [
      {
        at: "2026-09-03T20:10:00Z",
        stage: "Fixed",
        text: "Pages load in their usual 40 ms again. A customer's sale drew more visitors than we had room for, so Frankfurt has twice the room now.",
      },
    ],
  },
];

export const PLANNED: PlannedWork[] = [
  {
    id: "disks",
    title: "Databases move to faster disks",
    from: "2026-11-26T02:00:00Z",
    to: "2026-11-26T02:30:00Z",
    where: "Frankfurt",
    notice: "Saving can fail for up to 30 seconds. Reading carries on.",
  },
  {
    id: "builders",
    title: "Build machines get more memory",
    from: "2026-12-01T05:00:00Z",
    to: "2026-12-01T06:00:00Z",
    where: "All regions",
    notice: "Builds started in that hour can wait up to 10 minutes.",
  },
];
