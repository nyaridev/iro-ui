// Text and code icons: type, fonts, code, the terminal and bugs.

// ── Dependencies ──────────────────────────
import { c, icon, p, r } from "../icon";
import { cross, digit, FRAME } from "../shapes";

// ── Constants ─────────────────────────────
const LETTER_H = p("M3 5v14M11 5v14M3 12h8");

// ── Public API ────────────────────────────
export const TypeIcon = /* @__PURE__ */ icon("type", { bold: p("M4.5 7.5v-3h15v3M12 4.5v15M8.75 19.5h6.5") });
export const FontIcon = /* @__PURE__ */ icon("font", {
  bold: `${p("M2.5 18.5l4.75-13L12 18.5M4.1 14.1h6.3M21 13v5.5")}${c(18.25, 15.75, 2.75)}`,
});
export const CodeIcon = /* @__PURE__ */ icon("code", {
  bold: p("M7.25 7.5 2.75 12l4.5 4.5M16.75 7.5l4.5 4.5-4.5 4.5M13.25 5l-2.5 14"),
});
export const BracesIcon = /* @__PURE__ */ icon("braces", {
  // The sparkle is filled in both drawings: an outline this small closes up.
  bold: `${p(
    "M8.5 3.5H8a3 3 0 0 0-3 3v2.75A2.75 2.75 0 0 1 2.5 12 2.75 2.75 0 0 1 5 14.75v2.75a3 3 0 0 0 3 3h.5M15.5 3.5h.5a3 3 0 0 1 3 3v2.75A2.75 2.75 0 0 0 21.5 12a2.75 2.75 0 0 0-2.5 2.75v2.75a3 3 0 0 1-3 3h-.5",
  )}<path fill="currentColor" d="M12 8.75c.4 2.1 1.15 2.85 3.25 3.25-2.1.4-2.85 1.15-3.25 3.25-.4-2.1-1.15-2.85-3.25-3.25 2.1-.4 2.85-1.15 3.25-3.25z"/>`,
});
export const TerminalIcon = /* @__PURE__ */ icon("terminal", {
  body: FRAME,
  cut: p("M7 9.25 9.75 12 7 14.75M13 15h4"),
});
export const BugIcon = /* @__PURE__ */ icon("bug", {
  body: r(7, 8.5, 10, 12.5, 5),
  cut: p("M12 13v4"),
  bold: p(
    "M9 9V6.5a3 3 0 0 1 6 0V9M7 14H3M17 14h4M7.75 10.5 4.5 8M16.25 10.5 19.5 8M7.4 18l-3.15 2.25M16.6 18l3.15 2.25",
  ),
});
export const BoldIcon = /* @__PURE__ */ icon("bold", {
  bold: p("M7 4.5h6a3.75 3.75 0 0 1 0 7.5H7zM7 12h7a3.75 3.75 0 0 1 0 7.5H7z"),
});
export const ItalicIcon = /* @__PURE__ */ icon("italic", { bold: p("M10 4.5h8M6 19.5h8M14.25 4.5l-4.5 15") });
export const UnderlineIcon = /* @__PURE__ */ icon("underline", {
  bold: p("M6.5 3.5v7a5.5 5.5 0 0 0 11 0v-7M5 20.5h14"),
});
export const StrikethroughIcon = /* @__PURE__ */ icon("strikethrough", {
  bold: p(
    "M16.75 6.5C16 4.6 14.25 3.5 12 3.5c-2.75 0-4.75 1.6-4.75 4 0 2 1.25 3.25 3 4.5M3.5 12h17M14 12c1.9.75 3 2 3 4 0 2.75-2.1 4.5-5 4.5-2.5 0-4.4-1.25-5-3.5",
  ),
});
export const HeadingIcon = /* @__PURE__ */ icon("heading", { bold: p("M6 4.5v15M18 4.5v15M6 12h12") });
export const HeadingOneIcon = /* @__PURE__ */ icon("heading-one", { bold: `${LETTER_H}${digit(1, 19.5, 15.5)}` });
export const HeadingTwoIcon = /* @__PURE__ */ icon("heading-two", { bold: `${LETTER_H}${digit(2, 18.5, 15.5)}` });
export const HeadingThreeIcon = /* @__PURE__ */ icon("heading-three", { bold: `${LETTER_H}${digit(3, 18.5, 15.5)}` });
export const AlignLeftIcon = /* @__PURE__ */ icon("align-left", {
  bold: p("M3.5 4.5h17M3.5 9.5h10M3.5 14.5h17M3.5 19.5h10"),
});
export const AlignCenterIcon = /* @__PURE__ */ icon("align-center", {
  bold: p("M3.5 4.5h17M7 9.5h10M3.5 14.5h17M7 19.5h10"),
});
export const AlignRightIcon = /* @__PURE__ */ icon("align-right", {
  bold: p("M3.5 4.5h17M10.5 9.5h10M3.5 14.5h17M10.5 19.5h10"),
});
export const AlignJustifyIcon = /* @__PURE__ */ icon("align-justify", {
  bold: p("M3.5 4.5h17M3.5 9.5h17M3.5 14.5h17M3.5 19.5h17"),
});
export const ListOrderedIcon = /* @__PURE__ */ icon("list-ordered", {
  bold: `${digit(1, 5.5, 6.5)}${digit(2, 5.25, 17.5)}${p("M12 6.5h8.5M12 17.5h8.5")}`,
});
export const ListChecksIcon = /* @__PURE__ */ icon("list-checks", {
  bold: p("m2.75 7 2 2 4-4M2.75 17l2 2 4-4M13 7h7.5M13 17h7.5"),
});
export const IndentIcon = /* @__PURE__ */ icon("indent", {
  bold: p("M3.5 4.5h17M11.5 9.5h9M11.5 14.5h9M3.5 19.5h17M4 9.25 6.75 12 4 14.75"),
});
export const OutdentIcon = /* @__PURE__ */ icon("outdent", {
  bold: p("M3.5 4.5h17M11.5 9.5h9M11.5 14.5h9M3.5 19.5h17M6.5 9.25 3.75 12l2.75 2.75"),
});
export const QuoteIcon = /* @__PURE__ */ icon("quote", {
  body: `${r(3.5, 6, 6.5, 6.5, 1.5)}${r(14, 6, 6.5, 6.5, 1.5)}`,
  split: p("M10 10v2.5A5.5 5.5 0 0 1 6 18M20.5 10v2.5a5.5 5.5 0 0 1-4 5.5"),
  pieces: p(
    "M5 6h3.5A1.5 1.5 0 0 1 10 7.5v5c0 2.9-1.5 4.75-4 5.5 1.1-1.25 1.6-2.75 1.6-5.5H5A1.5 1.5 0 0 1 3.5 11V7.5A1.5 1.5 0 0 1 5 6zM15.5 6H19a1.5 1.5 0 0 1 1.5 1.5v5c0 2.9-1.5 4.75-4 5.5 1.1-1.25 1.6-2.75 1.6-5.5h-2.6A1.5 1.5 0 0 1 14 11V7.5A1.5 1.5 0 0 1 15.5 6z",
  ),
});
export const PilcrowIcon = /* @__PURE__ */ icon("pilcrow", {
  body: p("M12 4.5H9.25a4.25 4.25 0 0 0 0 8.5H12z"),
  // Its top meets the heavier line's.
  pieces: p("M12 4.125v8.5H9.25a4.25 4.25 0 0 1 0-8.5z"),
  bold: p("M12 4.5h7.25M12 4.5v15.5M16.5 4.5V20"),
});
export const TextCursorIcon = /* @__PURE__ */ icon("text-cursor", {
  bold: p(
    "M8 3.5h.5A3.5 3.5 0 0 1 12 7a3.5 3.5 0 0 1 3.5-3.5h.5M12 7v10M8 20.5h.5A3.5 3.5 0 0 0 12 17a3.5 3.5 0 0 0 3.5 3.5h.5",
  ),
});
export const TextSizeIcon = /* @__PURE__ */ icon("text-size", {
  bold: p("M3 7.5v-3h11v3M8.5 4.5v15M6 19.5h5M14.5 13v-1.75h6.75V13M17.9 11.25v8.25M16.4 19.5h3"),
});
export const TextColorIcon = /* @__PURE__ */ icon("text-color", {
  bold: p("M6.5 15 12 3l5.5 12M8.25 11.25h7.5M4 20.5h16"),
});
export const LineHeightIcon = /* @__PURE__ */ icon("line-height", {
  bold: p("M6.5 3.5v17M3.5 6.5l3-3 3 3M3.5 17.5l3 3 3-3M13.5 6h7M13.5 12h7M13.5 18h7"),
});
export const LetterSpacingIcon = /* @__PURE__ */ icon("letter-spacing", {
  bold: p("M3.5 4.5v15M20.5 4.5v15M7.75 17.5 12 6.5l4.25 11M9.25 13.75h5.5"),
});
export const WrapTextIcon = /* @__PURE__ */ icon("wrap-text", {
  bold: p("M3.5 4h17M3.5 10.5h13.25a3.5 3.5 0 0 1 0 7H12.5M15.25 14.75 12.5 17.5l2.75 2.75M3.5 17.5H8"),
});
export const RemoveFormattingIcon = /* @__PURE__ */ icon("remove-formatting", {
  bold: `${p("M3 6.75V4h13v2.75M10 4 7.75 19M5 19h5.5")}${cross(18.25, 16.25)}`,
});
export const SpellCheckIcon = /* @__PURE__ */ icon("spell-check", {
  bold: p("M3 13.5 7.75 3.5l4.75 10M4.6 10.25h6.3M10.5 17l4 4 7-7.5"),
});
export const LanguageIcon = /* @__PURE__ */ icon("language", {
  bold: p(
    "M3 5.75h10.5M8.25 3.25v2.5M11 5.75c-.75 4-3.5 7-7.5 8.5M5.75 9c1.25 1.75 2.75 3.25 4.75 4.25M12 21l4.5-10.25L21 21M13.6 17.5h5.8",
  ),
});
export const SeparatorHorizontalIcon = /* @__PURE__ */ icon("separator-horizontal", {
  bold: p("M3.5 12h17M8.75 6.75 12 3.5l3.25 3.25M8.75 17.25 12 20.5l3.25-3.25"),
});
export const SeparatorVerticalIcon = /* @__PURE__ */ icon("separator-vertical", {
  bold: p("M12 3.5v17M6.75 8.75 3.5 12l3.25 3.25M17.25 8.75 20.5 12l-3.25 3.25"),
});
export const PageBreakIcon = /* @__PURE__ */ icon("page-break", {
  // The same in both drawings: filled, the halves look like a burger.
  bold: p(
    "M5 8V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2M5 16v2a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3v-2M3.5 12h2.75M10.6 12h2.8M17.75 12h2.75",
  ),
});
export const CodeBlockIcon = /* @__PURE__ */ icon("code-block", {
  body: FRAME,
  cut: p("M9.75 9l-3 3 3 3M14.25 9l3 3-3 3"),
});
export const BracketsIcon = /* @__PURE__ */ icon("brackets", {
  bold: p("M9 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h2M15 3.5h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-2"),
});
export const ParenthesesIcon = /* @__PURE__ */ icon("parentheses", {
  bold: p("M8.75 3.5C6.25 6 5 9 5 12s1.25 6 3.75 8.5M15.25 3.5C17.75 6 19 9 19 12s-1.25 6-3.75 8.5"),
});
export const RegexIcon = /* @__PURE__ */ icon("regex", {
  bold: `<circle fill="currentColor" cx="5.75" cy="18" r="1.5"/>${p("M15.25 4v10.5M10.7 6.63l9.1 5.25M10.7 11.88l9.1-5.25")}`,
});
export const VariableIcon = /* @__PURE__ */ icon("variable", {
  bold: `${p("M6.25 4C4 6.25 2.75 9 2.75 12S4 17.75 6.25 20M17.75 4C20 6.25 21.25 9 21.25 12S20 17.75 17.75 20")}${cross(12, 12)}`,
});
export const BinaryIcon = /* @__PURE__ */ icon("binary", {
  bold: `${digit(1, 7.5, 6.5)}${digit(0, 16, 6.5)}${digit(0, 7.75, 17.5)}${digit(1, 16.25, 17.5)}`,
});
export const MarkdownIcon = /* @__PURE__ */ icon("markdown", {
  bold: p("M2.5 17.5v-11L7 12.25l4.5-5.75v11M18.5 6.5v11M15.5 14.5l3 3 3-3"),
});
export const GitCommitIcon = /* @__PURE__ */ icon("git-commit", {
  body: c(12, 12, 2.5),
  bold: p("M3 12h6.5M14.5 12H21"),
});
export const GitMergeIcon = /* @__PURE__ */ icon("git-merge", {
  body: `${c(6.5, 5.5, 2.5)}${c(6.5, 18.5, 2.5)}${c(17.5, 14, 2.5)}`,
  bold: p("M6.5 8v8M6.5 8c.25 3.5 3 6 6.5 6h2"),
});
export const GitPullRequestIcon = /* @__PURE__ */ icon("git-pull-request", {
  body: `${c(5.5, 5.5, 2.5)}${c(5.5, 18.5, 2.5)}${c(18.5, 18.5, 2.5)}`,
  bold: p("M5.5 8v8M18.5 16V7.5a2 2 0 0 0-2-2H12M14.5 3 12 5.5 14.5 8"),
});
export const GitCompareIcon = /* @__PURE__ */ icon("git-compare", {
  body: `${c(5.5, 5.5, 2.5)}${c(18.5, 18.5, 2.5)}`,
  bold: p("M5.5 8v8.5a2 2 0 0 0 2 2H12M9.5 16l2.5 2.5L9.5 21M18.5 16V7.5a2 2 0 0 0-2-2H12M14.5 3 12 5.5 14.5 8"),
});
export const GitForkIcon = /* @__PURE__ */ icon("git-fork", {
  body: `${c(6.5, 5.5, 2.5)}${c(17.5, 5.5, 2.5)}${c(12, 18.5, 2.5)}`,
  bold: p("M6.5 8v1.5a3 3 0 0 0 3 3h5a3 3 0 0 0 3-3V8M12 12.5V16"),
});
export const BugOffIcon = /* @__PURE__ */ icon("bug-off", {
  // A cross, not the strike: a strike leaves only crumbs of the bug.
  body: p("M9.75 6.4A4.25 4.25 0 0 1 14 10.65v1.85a4.25 4.25 0 0 1-8.5 0v-1.85A4.25 4.25 0 0 1 9.75 6.4z"),
  cut: p("M9.75 10v2.75"),
  bold: `${p("M7.2 6.75V4.8a2.55 2.55 0 0 1 5.1 0v1.95M5.5 11.25H2.25M14 11.25h3.25M6.15 8.25 3.5 6M13.35 8.25 16 6M5.9 14.5l-2.65 2")}${cross(19.25, 18.75)}`,
});
