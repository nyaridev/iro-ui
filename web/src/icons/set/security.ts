// Security icons: locks, keys and shields.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { alert, BADGE_CLOCK, BADGE_HANDS, check, cross, DISC, person, plus, STRIKE } from "../shapes";

// ── Constants ─────────────────────────────
const SHIELD = p("M12 2.75 19.5 5.5v5.75c0 4.7-3.1 8.3-7.5 10-4.4-1.7-7.5-5.3-7.5-10V5.5z");
/** What the shield keeps on each side of the strike; open, so the line drawing ends round there. */
const SHIELD_SIDES = [
  "M9.48 3.68 12 2.75l7.5 2.75v5.75c0 .77-.08 1.5-.24 2.21",
  "M14.31 20.11c-.72.44-1.49.82-2.31 1.14-4.4-1.7-7.5-5.3-7.5-10v-.95",
];
const CASE = r(4.5, 10.5, 15, 10.5, 3);
/** A lock moved left and opened around a badge. */
const CASE_OPEN = "M8.6 21H5.5a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3h4.63";
/** A paper opened around its seal. */
const PAPER = "M11.2 17.25H6a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2.39";
const SEAL = `${c(17.25, 14.25, 3)}${p("M15.25 16.5v5l2-1.1 2 1.1v-5")}`;

// ── Public API ────────────────────────────
export const LockIcon = /* @__PURE__ */ icon("lock", { body: CASE, bold: p("M8 10.5V7a4 4 0 0 1 8 0v3.5") });
export const UnlockIcon = /* @__PURE__ */ icon("unlock", { body: CASE, bold: p("M8 10.5V7a4 4 0 0 1 7.75-1.4") });
export const KeyIcon = /* @__PURE__ */ icon("key", {
  body: c(8, 16, 5),
  cut: dot(8, 16, 1.75),
  bold: p("m11.55 12.45 8.95-8.95M17.75 6.25l2.75 2.75M14.5 9.5l2.5 2.5"),
});
export const ShieldIcon = /* @__PURE__ */ icon("shield", { body: SHIELD });
export const ShieldCheckIcon = /* @__PURE__ */ icon("shield-check", { body: SHIELD, cut: check(12, 11.75) });
export const ShieldPlusIcon = /* @__PURE__ */ icon("shield-plus", { body: SHIELD, cut: plus(12, 11.75) });
export const ShieldCloseIcon = /* @__PURE__ */ icon("shield-close", { body: SHIELD, cut: cross(12, 11.75) });
export const ShieldAlertIcon = /* @__PURE__ */ icon("shield-alert", { body: SHIELD, cut: alert(12, 11.75) });
export const ShieldUserIcon = /* @__PURE__ */ icon("shield-user", { body: SHIELD, cut: person(12, 11.75) });
export const ShieldOffIcon = /* @__PURE__ */ icon("shield-off", {
  body: SHIELD_SIDES.map(p).join(""),
  pieces: SHIELD_SIDES.map((d) => p(`${d}z`)).join(""),
  bold: STRIKE,
});
export const LockClockIcon = /* @__PURE__ */ icon("lock-clock", {
  body: `${p(CASE_OPEN)}${BADGE_CLOCK}`,
  // The case reaches a little further right here, as far as the shackle's heavier line.
  pieces: `${p("M8.6 21H5.5a3 3 0 0 1-3-3v-4.5a3 3 0 0 1 3-3h5A8.75 8.75 0 0 0 8.6 21z")}${BADGE_CLOCK}`,
  cut: BADGE_HANDS,
  bold: p("M4.63 10.5v-5a2.75 2.75 0 0 1 5.5 0v5"),
});
export const KeyRoundIcon = /* @__PURE__ */ icon("key-round", {
  body: c(12, 7.75, 5),
  cut: dot(12, 7.75, 1.75),
  bold: p("M12 12.75v8.5M12 16.75h3M12 21.25h4"),
});
export const KeyholeIcon = /* @__PURE__ */ icon("keyhole", {
  body: DISC,
  cut: '<path fill="currentColor" d="M10 9.5a2 2 0 1 1 3 1.73l1 4.27h-4l1-4.27A2 2 0 0 1 10 9.5z"/>',
});
export const PasswordIcon = /* @__PURE__ */ icon("password", {
  body: r(2.5, 6, 19, 12, 3),
  cut: `${dot(7.25, 12, 1.75)}${dot(12, 12, 1.75)}${dot(16.75, 12, 1.75)}`,
});
export const FingerprintIcon = /* @__PURE__ */ icon("fingerprint", {
  bold: p(
    "M3.9 15.5c.25-1.25.35-2.5.35-4a7.75 7.75 0 0 1 15.5 0c0 2.4-.1 4.4-.5 6.25M6.75 19.5c.85-2.3 1.25-5 1.25-8a4 4 0 0 1 8 0c0 3.2-.35 6-1.25 8.75M12 11.5c0 3.5-.45 6.5-1.6 9.25",
  ),
});
export const VaultIcon = /* @__PURE__ */ icon("vault", {
  body: r(3.5, 3, 17, 16.5, 3),
  cut: `${c(12, 11.25, 2.5)}${p("M12 8.75v-2M12 13.75v2M9.5 11.25h-2M14.5 11.25h2")}`,
  bold: p("M7.5 19.5v1.75M16.5 19.5v1.75"),
});
export const IncognitoIcon = /* @__PURE__ */ icon("incognito", {
  body: `${p("M6.75 10.5l1.1-5a2.5 2.5 0 0 1 3.3-1.8l.2.07a2 2 0 0 0 1.3 0l.2-.07a2.5 2.5 0 0 1 3.3 1.8l1.1 5z")}${c(7, 17.5, 3)}${c(17, 17.5, 3)}`,
  bold: p("M2.75 10.5h18.5M10 17.1c1.1-.8 2.9-.8 4 0"),
});
export const CctvIcon = /* @__PURE__ */ icon("cctv", {
  body: `<g transform="rotate(20 12.5 9.5)">${r(3.5, 5.75, 16, 7, 1.5)}</g>`,
  cut: `<g transform="rotate(20 12.5 9.5)">${dot(15.25, 9.25)}</g>`,
  bold: p("M7.63 11.75V16a2 2 0 0 1-2 2H4M4 15v6"),
});
export const CertificateIcon = /* @__PURE__ */ icon("certificate", {
  body: `${p(PAPER)}${SEAL}`,
  // The seal has a hole in the solid drawing: whole, it reads as a head on shoulders.
  pieces: `${p(`${PAPER}A6.75 6.75 0 0 0 11.2 17.25z`)}<path fill-rule="evenodd" d="M14.25 14.25a3 3 0 1 1 6 0a3 3 0 1 1-6 0zM15.2 14.25a2.05 2.05 0 1 0 4.1 0a2.05 2.05 0 1 0-4.1 0z"/>${p("M15.25 18.5v3l2-1.1 2 1.1v-3z")}`,
  cut: p("M7 7.5h5.5M7 11.25h2.5"),
});
