// Health icons: medicine, first aid, the body and what makes it ill.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { leaning, plus } from "../shapes";

// ── Constants ─────────────────────────────
const HEART = "M12 20.5S3 15.3 3 9.4a4.9 4.9 0 0 1 9-2.7 4.9 4.9 0 0 1 9 2.7c0 5.9-9 11.1-9 11.1z";
/** A capsule standing up around the middle: its length without the caps, its radius. */
const capsule = (half: number, rad: number) =>
  p(`M${12 - rad} ${12 - half}a${rad} ${rad} 0 0 1 ${2 * rad} 0v${2 * half}a${rad} ${rad} 0 0 1 ${-2 * rad} 0z`);
/** Its two halves, apart. */
const capsuleHalves = (half: number, rad: number) =>
  p(
    `M${12 - rad} 10v${2 - half}a${rad} ${rad} 0 0 1 ${2 * rad} 0v${half - 2}zM${12 - rad} 14v${half - 2}a${rad} ${rad} 0 0 0 ${2 * rad} 0V14z`,
  );
/** Beside a tablet. */
const besideTablet = (markup: string) => `<g transform="translate(-3.5 -3.5)">${leaning(markup)}</g>`;

// ── Public API ────────────────────────────
export const HeartPulseIcon = /* @__PURE__ */ icon("heart-pulse", {
  body: p(HEART),
  cut: p("M7.6 12.5h1.65l1.75-2.75 2 5.25 1.6-2.5h1.8"),
});
export const StethoscopeIcon = /* @__PURE__ */ icon("stethoscope", {
  body: c(18.75, 10.5, 2.25),
  bold: p(
    "M6 3H4.75a1.25 1.25 0 0 0-1.25 1.25V8a5 5 0 0 0 10 0V4.25A1.25 1.25 0 0 0 12.25 3H11M8.5 13v2.75a5 5 0 0 0 10.25 0v-3",
  ),
});
export const PillIcon = /* @__PURE__ */ icon("pill", {
  body: `${besideTablet(capsule(2.75, 3.25))}${c(17, 17, 4.25)}`,
  split: besideTablet(p("M8.75 12h6.5")),
  pieces: `${besideTablet(capsuleHalves(2.75, 3.25))}${c(17, 17, 4.25)}`,
  cut: p("M16 17h2"),
});
export const CapsuleIcon = /* @__PURE__ */ icon("capsule", {
  body: leaning(capsule(5.5, 4.5)),
  split: leaning(p("M7.5 12h9")),
  pieces: leaning(capsuleHalves(5.5, 4.5)),
});
export const SyringeIcon = /* @__PURE__ */ icon("syringe", {
  body: leaning(p("M8.25 7.5h7.5v8.25a1.5 1.5 0 0 1-1.5 1.5h-4.5a1.5 1.5 0 0 1-1.5-1.5z")),
  cut: leaning(p("M12 11v2.75")),
  bold: leaning(p("M6.5 7.5h11M12 7.5V2.5M9 2.5h6M12 17.25v6")),
});
export const BandageIcon = /* @__PURE__ */ icon("bandage", {
  body: leaning(r(7, 2.5, 10, 19, 3)),
  // The pad's edges show in the line drawing only: divided, the solid bandage falls into three blocks.
  split: leaning(p("M7 6.75h10M7 17.25h10")),
  cut: leaning(`${dot(10.3, 10.3)}${dot(13.7, 10.3)}${dot(10.3, 13.7)}${dot(13.7, 13.7)}`),
});
export const FirstAidIcon = /* @__PURE__ */ icon("first-aid", {
  body: r(3, 7.5, 18, 13, 3),
  cut: plus(12, 14),
  bold: p("M8.5 7.5V5.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2"),
});
export const MedicalCrossIcon = /* @__PURE__ */ icon("medical-cross", {
  body: p(
    "M8.75 4.5A1.5 1.5 0 0 1 10.25 3L13.75 3A1.5 1.5 0 0 1 15.25 4.5L15.25 8.25A.5 .5 0 0 0 15.75 8.75L19.5 8.75A1.5 1.5 0 0 1 21 10.25L21 13.75A1.5 1.5 0 0 1 19.5 15.25L15.75 15.25A.5 .5 0 0 0 15.25 15.75L15.25 19.5A1.5 1.5 0 0 1 13.75 21L10.25 21A1.5 1.5 0 0 1 8.75 19.5L8.75 15.75A.5 .5 0 0 0 8.25 15.25L4.5 15.25A1.5 1.5 0 0 1 3 13.75L3 10.25A1.5 1.5 0 0 1 4.5 8.75L8.25 8.75A.5 .5 0 0 0 8.75 8.25z",
  ),
});
export const ToothIcon = /* @__PURE__ */ icon("tooth", {
  body: p(
    "M12 5.1c-1.2-.9-2.5-1.6-4.1-1.6-2.9 0-4.9 2.3-4.9 5.25 0 2.2.95 3.6 1.7 5.25.6 1.35.7 2.9 1 4.5.25 1.35.7 2.25 1.75 2.25 1.4 0 1.65-1.6 2.05-3.35.35-1.6.85-2.9 2.5-2.9s2.15 1.3 2.5 2.9c.4 1.75.65 3.35 2.05 3.35 1.05 0 1.5-.9 1.75-2.25.3-1.6.4-3.15 1-4.5.75-1.65 1.7-3.05 1.7-5.25C21 5.8 19 3.5 16.1 3.5c-1.6 0-2.9.7-4.1 1.6z",
  ),
});
export const LungsIcon = /* @__PURE__ */ icon("lungs", {
  body: `${p("M9 9.25C9 7.75 8.4 7 7.4 7 5 7 2.75 12 2.75 17.25c0 1.85.9 3 2.35 3C7.25 20.25 9 19 9 16.5z")}${p("M15 9.25c0-1.5.6-2.25 1.6-2.25 2.4 0 4.65 5 4.65 10.25 0 1.85-.9 3-2.35 3-2.15 0-3.9-1.25-3.9-3.75z")}`,
  bold: p("M12 3v7.5M12 10.5l-3 2.25M12 10.5l3 2.25"),
});
export const FaceMaskIcon = /* @__PURE__ */ icon("face-mask", {
  body: p("M6.25 7.65c2-.5 3.75-1.75 5.75-1.75s3.75 1.25 5.75 1.75v5.25c0 3-3 5.25-5.75 5.25s-5.75-2.25-5.75-5.25z"),
  cut: p("M9.75 10.25h4.5M9.75 14h4.5"),
  bold: p(
    "M6.25 8.15L3.6 7.4a1.1 1.1 0 0 0-1.35 1.25c.4 2.6 1.75 4.4 4 5.5M17.75 8.15l2.65-.75a1.1 1.1 0 0 1 1.35 1.25c-.4 2.6-1.75 4.4-4 5.5",
  ),
});
export const VirusIcon = /* @__PURE__ */ icon("virus", {
  body: c(12, 12, 5.5),
  cut: `${dot(10.9, 10.1)}${dot(13.1, 13.9)}`,
  bold: `${p("M12 6.5v-3M12 17.5v3M7.24 9.25l-2.6-1.5M16.76 9.25l2.6-1.5M7.24 14.75l-2.6 1.5M16.76 14.75l2.6 1.5")}${dot(12, 3.25, 1.75)}${dot(12, 20.75, 1.75)}${dot(4.42, 7.62, 1.75)}${dot(19.58, 7.62, 1.75)}${dot(4.42, 16.38, 1.75)}${dot(19.58, 16.38, 1.75)}`,
});
export const DnaIcon = /* @__PURE__ */ icon("dna", {
  bold: leaning(
    p(
      "M8.5 1.75C9 3.4 10.5 4.25 12 5.25S16.75 8.5 16.75 12 13.5 17.75 12 18.75 9 20.6 8.5 22.25M15.5 1.75C15 3.4 13.5 4.25 12 5.25S7.25 8.5 7.25 12s3.25 5.75 4.75 6.75 3 1.85 3.5 3.5M7.6 10h8.8M7.6 14h8.8",
    ),
  ),
});
