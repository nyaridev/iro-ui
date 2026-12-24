// People icons: people, groups, faces and signatures.

// ── Dependencies ──────────────────────────
import { c, dot, type IconParts, icon, p, r } from "../icon";
import {
  BADGE_GEAR,
  BADGE_HANDLE,
  BADGE_LENS,
  BADGE_LOCK,
  BADGE_PENCIL,
  BADGE_SHACKLE,
  BADGE_TEETH,
  cross,
  DISC,
  FRAME,
  minus,
  person,
  plus,
  SQUARE,
  star,
} from "../shapes";

// ── Constants ─────────────────────────────
/** A person left of the middle, with room beside them. */
const PERSON = `${c(9, 7.5, 3.75)}${p("M2.5 19.5A4.5 4.5 0 0 1 7 15h4a4.5 4.5 0 0 1 4.5 4.5A1.5 1.5 0 0 1 14 21H4a1.5 1.5 0 0 1-1.5-1.5z")}`;
/** A person whose shoulders open around a larger badge at the lower right, as a file's do. */
const SHOULDERS_OPEN = "M8.34 20.5H4A1.5 1.5 0 0 1 2.5 19 4.5 4.5 0 0 1 7 14.5h.79";
const personBeside = (badge: string, rest: IconParts = {}): IconParts => ({
  body: `${c(9, 7, 3.75)}${p(SHOULDERS_OPEN)}${badge}`,
  pieces: `${c(9, 7, 3.75)}${p(`${SHOULDERS_OPEN}A8.75 8.75 0 0 0 8.34 20.5z`)}${badge}`,
  ...rest,
});
/** A person inside a shape, filled. */
const PORTRAIT = `<g fill="currentColor">${c(12, 8.75, 1.75)}${p("M8.3 16.4c0-1.7 1.65-2.65 3.7-2.65s3.7.95 3.7 2.65z")}</g>`;

// ── Public API ────────────────────────────
export const UserIcon = /* @__PURE__ */ icon("user", {
  body: `${c(12, 7.25, 4)}${p("M4 19.5A4.5 4.5 0 0 1 8.5 15h7a4.5 4.5 0 0 1 4.5 4.5 1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z")}`,
});
export const UsersIcon = /* @__PURE__ */ icon("users", {
  body: PERSON,
  bold: p("M16 4a3.75 3.75 0 0 1 0 7M18.75 15.25a4.5 4.5 0 0 1 2.75 4.25"),
});
export const UserPlusIcon = /* @__PURE__ */ icon("user-plus", { body: PERSON, bold: plus(18.75, 10) });
export const FigureIcon = /* @__PURE__ */ icon("figure", {
  body: c(12, 4.5, 2),
  bold: p("M5 9.75c2 .75 4.5 1 7 1s5-.25 7-1M12 10.75v4M12 14.75 8.75 21M12 14.75 15.25 21"),
});
export const FaceScanIcon = /* @__PURE__ */ icon("face-scan", {
  body: c(12, 8.5, 2.25),
  bold: p(
    "M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16M7.75 16.75a3 3 0 0 1 3-2.5h2.5a3 3 0 0 1 3 2.5",
  ),
});
export const SignatureIcon = /* @__PURE__ */ icon("signature", {
  bold: p(
    "M3.5 15c2.75-1.5 4.25-10 7-10 2.25 0-.25 9 1.75 9 1.75 0 2.5-3.5 4.25-3.5 1.5 0 1 2.75 2.5 2.75.6 0 1.1-.3 1.5-.75M3.5 20h17",
  ),
});
export const UserMinusIcon = /* @__PURE__ */ icon("user-minus", { body: PERSON, bold: minus(18.75, 10) });
export const UserCheckIcon = /* @__PURE__ */ icon("user-check", {
  body: PERSON,
  // Smaller than the shared check: that one would touch the head.
  bold: p("m16.25 10 2 2 3.75-3.75"),
});
export const UserCloseIcon = /* @__PURE__ */ icon("user-close", { body: PERSON, bold: cross(19, 10) });
export const UserStarIcon = /* @__PURE__ */ icon("user-star", { body: PERSON, bold: star(18.85, 11) });
export const UserEditIcon = /* @__PURE__ */ icon("user-edit", personBeside(BADGE_PENCIL));
export const UserSettingsIcon = /* @__PURE__ */ icon("user-settings", personBeside(BADGE_GEAR, { bold: BADGE_TEETH }));
export const UserSearchIcon = /* @__PURE__ */ icon("user-search", personBeside(BADGE_LENS, { bold: BADGE_HANDLE }));
export const UserLockIcon = /* @__PURE__ */ icon("user-lock", personBeside(BADGE_LOCK, { bold: BADGE_SHACKLE }));
export const UserCircleIcon = /* @__PURE__ */ icon("user-circle", { body: DISC, cut: PORTRAIT });
export const UserSquareIcon = /* @__PURE__ */ icon("user-square", { body: SQUARE, cut: PORTRAIT });
export const TeamIcon = /* @__PURE__ */ icon("team", {
  body: `${c(12, 7.5, 3.25)}${p("M6.75 18.75a4 4 0 0 1 4-4h2.5a4 4 0 0 1 4 4 1.5 1.5 0 0 1-1.5 1.5h-7.5a1.5 1.5 0 0 1-1.5-1.5z")}`,
  bold: `${dot(4.25, 9.25, 1.75)}${dot(19.75, 9.25, 1.75)}${p("M2.25 17a3 3 0 0 1 2.25-2.9M21.75 17a3 3 0 0 0-2.25-2.9")}`,
});
export const BabyIcon = /* @__PURE__ */ icon("baby", {
  body: c(12, 13, 7.75),
  cut: `${dot(9.25, 13)}${dot(14.75, 13)}${p("M9.75 16.5a3 3 0 0 0 4.5 0")}`,
  bold: `${dot(3.5, 13.5)}${dot(20.5, 13.5)}${p("M12 5.25c-.9-1.6.4-3 2-2.5")}`,
});
export const AccessibilityIcon = /* @__PURE__ */ icon("accessibility", {
  body: c(10, 4.25, 2),
  bold: p("M10 9.75v5.75h4.75l2.75 5h2M10 11.75h4M6.18 12.75a5 5 0 0 0 6.75 7.37"),
});
export const WalkIcon = /* @__PURE__ */ icon("walk", {
  body: c(13, 4.25, 2),
  bold: p("M12.75 9.75 11.25 15l3.25 2.25 1 4M11.25 15 10 18.25l-3 3M7.5 13.75l1-3 4.25-1 2.25 3 2.75.75"),
});
export const RunIcon = /* @__PURE__ */ icon("run", {
  body: c(15.5, 4.25, 2),
  bold: p("M13.25 9.5l-2.75 5 3.75 2.25-1 4.75M10.5 14.5 9 17.25H4.25M5.5 11.75l3.25-3 4.5.75 2.25 3h4"),
});
export const IdCardIcon = /* @__PURE__ */ icon("id-card", {
  body: FRAME,
  cut: `${person(9, 12)}${p("M15.25 10.25h2.25M15.25 13.75h2.25")}`,
});
export const ContactBookIcon = /* @__PURE__ */ icon("contact-book", {
  body: r(5.5, 3, 14.5, 18, 3),
  cut: person(12.75, 12),
  bold: p("M3.5 7.5h2M3.5 12h2M3.5 16.5h2"),
});
export const EarIcon = /* @__PURE__ */ icon("ear", {
  bold: p(
    "M6.25 9.25a5.75 5.75 0 0 1 11.5 0c0 3.25-2.75 3.9-3.5 6.25-.65 2.1-1.5 5-4 5a3.25 3.25 0 0 1-3.25-3.25M10 9.25a2 2 0 1 1 3.75 1",
  ),
});
export const FootprintsIcon = /* @__PURE__ */ icon("footprints", {
  body: `${p("M4 6.75A3.4 3.4 0 0 1 7 3c1.85 0 2.75 1.9 2.75 4 0 1.75-.4 2.25-.4 4H5c-.1-1.25-1-2.5-1-4.25z")}${p("M20 9.75A3.4 3.4 0 0 0 17 6c-1.85 0-2.75 1.9-2.75 4 0 1.75.4 2.25.4 4H19c.1-1.25 1-2.5 1-4.25z")}`,
  bold: '<path fill="currentColor" d="M5.5 15H9v.75a1.75 1.75 0 0 1-3.5 0zM15 18h3.5v.75a1.75 1.75 0 0 1-3.5 0z"/>',
});
export const GlassesIcon = /* @__PURE__ */ icon("glasses", {
  body: `${c(6.75, 14.5, 3.75)}${c(17.25, 14.5, 3.75)}`,
  // As far out as the heavier temples.
  pieces: `${c(6.75, 14.5, 4.125)}${c(17.25, 14.5, 4.125)}`,
  bold: p(
    "M10.25 13.5c1.1-.75 2.4-.75 3.5 0M3 14.25 5 7.5a1.5 1.5 0 0 1 1.45-1.1H7.5M21 14.25l-2-6.75a1.5 1.5 0 0 0-1.45-1.1H16.5",
  ),
});
export const SpeakingIcon = /* @__PURE__ */ icon("speaking", {
  body: PERSON,
  bold: p("M16 5a3.75 3.75 0 0 1 0 5M19 2.75a7.25 7.25 0 0 1 0 9.5"),
});
