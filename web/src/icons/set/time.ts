// Time icons: clocks, timers and calendars.

// ── Dependencies ──────────────────────────
import { c, dot, type IconParts, icon, p, r } from "../icon";
import { block, check, cross, DISC, minus, plus } from "../shapes";

// ── Constants ─────────────────────────────
const CALENDAR = r(3.5, 5, 17, 16, 3);
const CALENDAR_LINE = p("M3.5 10.5h17");
const CALENDAR_PIECES = `${block(3.5, 5, 17, 3.5, [3, 3, 0.5, 0.5])}${block(3.5, 12.5, 17, 8.5, [0.5, 0.5, 3, 3])}`;
const CALENDAR_RINGS = p("M8 2.75v4M16 2.75v4");
const CALENDAR_OPEN = "M11.44 20.75H6a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3h10.5a3 3 0 0 1 3 3v2.5";
const CALENDAR_LOW = "M11.44 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h10.68a7.25 7.25 0 0 0-2.74 8.5z";
/** A calendar moved up and left, with a badge at its lower right, centered on (18.25, 18.25): opened 7.25 around it. */
const calendarBeside = (badge: string, low = CALENDAR_LOW): IconParts => ({
  body: p(CALENDAR_OPEN),
  split: p("M3 10.25h16.5"),
  pieces: `${block(3, 4.75, 16.5, 3.5, [3, 3, 0.5, 0.5])}${p(low)}`,
  bold: `${p("M7.5 2.5v4M15 2.5v4")}${badge}`,
});
/** The clock opened 6.75 around a badge centered on (18.5, 18.25). */
const CLOCK_OPEN = "M12.33 20.99A9 9 0 1 1 21 11.98";
const clockBeside = (badge: string): IconParts => ({
  body: p(CLOCK_OPEN),
  pieces: p(`${CLOCK_OPEN}A6.75 6.75 0 0 0 12.33 20.99z`),
  // The hands point away from the badge.
  cut: p("M12 7v5l-3 1.75"),
  bold: badge,
});

// ── Public API ────────────────────────────
export const ClockIcon = /* @__PURE__ */ icon("clock", { body: DISC, cut: p("M12 7v5l3.25 2") });
export const CalendarIcon = /* @__PURE__ */ icon("calendar", {
  body: CALENDAR,
  split: CALENDAR_LINE,
  pieces: CALENDAR_PIECES,
  bold: CALENDAR_RINGS,
});
export const AlarmIcon = /* @__PURE__ */ icon("alarm", {
  body: c(12, 13.25, 7.25),
  cut: p("M12 9.25v4l2.5 1.5"),
  bold: p("M2.75 6.75 6 3.5M21.25 6.75 18 3.5M6.75 18.75 5 20.75M17.25 18.75l1.75 2"),
});
export const StopwatchIcon = /* @__PURE__ */ icon("stopwatch", {
  body: c(12, 13.5, 7.75),
  cut: p("M12 9.25v4.25"),
  bold: p("M9.5 2.5h5M12 2.5v3.25M18.25 7l1.5-1.5"),
});
export const TimerIcon = /* @__PURE__ */ icon("timer", { bold: p("M12 6.5V3a9 9 0 1 1-7.05 3.4M12 12 8.5 8.5") });
export const HourglassIcon = /* @__PURE__ */ icon("hourglass", {
  body: p(
    "M6.75 3v2.75C6.75 9 10.25 9.75 10.25 12s-3.5 3-3.5 6.25V21h10.5v-2.75c0-3.25-3.5-4-3.5-6.25s3.5-3 3.5-6.25V3z",
  ),
  bold: p("M5 3h14M5 21h14"),
});
export const CalendarPlusIcon = /* @__PURE__ */ icon("calendar-plus", calendarBeside(plus(18.25, 18.25)));
export const CalendarMinusIcon = /* @__PURE__ */ icon("calendar-minus", calendarBeside(minus(18.25, 18.25)));
export const CalendarCheckIcon = /* @__PURE__ */ icon(
  "calendar-check",
  calendarBeside(
    check(18, 18.5),
    // The check reaches further left than the other badges.
    "M10.94 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h10.18a7.25 7.25 0 0 0-2.74 8.5z",
  ),
);
export const CalendarCloseIcon = /* @__PURE__ */ icon("calendar-close", calendarBeside(cross(18.25, 18.25)));
export const CalendarDaysIcon = /* @__PURE__ */ icon("calendar-days", {
  body: CALENDAR,
  split: CALENDAR_LINE,
  pieces: CALENDAR_PIECES,
  cut: `${dot(7.5, 15.75, 1.75)}${dot(12, 15.75, 1.75)}${dot(16.5, 15.75, 1.75)}`,
  bold: CALENDAR_RINGS,
});
export const CalendarClockIcon = /* @__PURE__ */ icon("calendar-clock", {
  // Opened wider than for the other badges: 8 around (17.25, 17.25).
  body: `${p("M10.06 20.75H6a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3h10.5a3 3 0 0 1 3 3v1")}${c(17.25, 17.25, 4.5)}`,
  split: p("M3 10.25h10.38"),
  pieces: `${block(3, 4.75, 16.5, 3.5, [3, 3, 0.5, 0.5])}${p("M10.06 20.75H6a3 3 0 0 1-3-3v-5a.5.5 0 0 1 .5-.5h7.51a8 8 0 0 0-.95 8.5z")}${c(17.25, 17.25, 4.5)}`,
  cut: p("M17.25 16v1.25l.9.6"),
  bold: p("M7.5 2.5v4M15 2.5v4"),
});
export const ClockPlusIcon = /* @__PURE__ */ icon("clock-plus", clockBeside(plus(18.5, 18.25)));
export const ClockAlertIcon = /* @__PURE__ */ icon(
  "clock-alert",
  clockBeside(`${p("M18.5 15v2.25")}${dot(18.5, 21.25)}`),
);
