// Communication icons: chat, mail, sending, sharing and connections.

// ── Dependencies ──────────────────────────
import { c, dot, type IconParts, icon, p, r } from "../icon";
import { alert, check, cross, FRAME, plus } from "../shapes";

// ── Constants ─────────────────────────────
const WIFI = `${p("M2.45 8.95a13.5 13.5 0 0 1 19.1 0M5.46 11.96a9.25 9.25 0 0 1 13.08 0M8.46 14.96a5 5 0 0 1 7.08 0")}${dot(12, 18.5, 1.75)}`;
/** The waves without what's under a badge at the lower right. */
const WIFI_OPEN = `${p("M2.45 8.95a13.5 13.5 0 0 1 19.1 0M5.46 11.96a9.25 9.25 0 0 1 10.88-1.63M8.46 14.96A5 5 0 0 1 12 13.5")}${dot(12, 18.5, 1.75)}`;
const CHAT = p(
  "M12 3.5c5 0 9 3.5 9 7.75S17 19 12 19c-1.2 0-2.4-.2-3.5-.6L4 20.5l1.1-4.1A7.2 7.2 0 0 1 3 11.25C3 7 7 3.5 12 3.5z",
);
/** An envelope moved up and left, with a badge at its lower right, centered on (18.25, 18.25): opened 7.25 around it. */
const mailBeside = (badge: string): IconParts => ({
  body: p("M11 18.25H5.5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.11"),
  split: p("m2.5 6.15 7.5 5.1a2.7 2.7 0 0 0 3 0l7.5-5.1"),
  pieces: `${p("M3.7 3.85a3 3 0 0 1 1.8-.6h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L3.7 4.55z")}${p("M11 18.25H5.5a3 3 0 0 1-3-3V8.57l6.4 4.35a4.6 4.6 0 0 0 3.82.64A7.25 7.25 0 0 0 11 18.25z")}`,
  bold: badge,
});
/** An arrow to the left that curves up from below. */
const REPLY = p(
  "M10.25 5.6v3.65C17.5 9.5 21 13 21 18.5a.75.75 0 0 1-1.4.4c-2-2.9-4.85-4.15-9.35-4.15v3.65a1 1 0 0 1-1.7.7L3.3 12.7a1 1 0 0 1 0-1.4l5.25-6.4a1 1 0 0 1 1.7.7z",
);
/** The handset, its ear at the upper left: the upper right stays free. */
const HANDSET = p(
  "M6 3.5h2.2a1.75 1.75 0 0 1 1.65 1.2l1 3a1.75 1.75 0 0 1-.5 1.85L8.9 10.8a13 13 0 0 0 4.3 4.3l1.25-1.45a1.75 1.75 0 0 1 1.85-.5l3 1a1.75 1.75 0 0 1 1.2 1.65V18a2.5 2.5 0 0 1-2.5 2.5C10 20.5 3.5 14 3.5 6A2.5 2.5 0 0 1 6 3.5z",
);

// ── Public API ────────────────────────────
export const ChatIcon = /* @__PURE__ */ icon("chat", {
  body: CHAT,
  cut: `${dot(8, 11.25)}${dot(12, 11.25)}${dot(16, 11.25)}`,
});
export const MailIcon = /* @__PURE__ */ icon("mail", {
  body: FRAME,
  split: p("m3 7.4 7.5 5.1a2.7 2.7 0 0 0 3 0L21 7.4"),
  pieces: `${p("M4.2 5.1A3 3 0 0 1 6 4.5h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L4.2 5.8z")}${p("m3 9.82 6.4 4.35a4.6 4.6 0 0 0 5.2 0L21 9.82v6.68a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`,
});
export const SendIcon = /* @__PURE__ */ icon("send", {
  body: p("M20.5 3.5 3 9.75l7.5 3.75 3.75 7.5z"),
  split: p("m10.5 13.5 4.75-4.75"),
  pieces: p("M20.5 3.5 3 9.75l5.85 2.92 5.05-5.05a1.75 1.75 0 0 1 2.48 2.48l-5.05 5.05L14.25 21z"),
});
export const ShareIcon = /* @__PURE__ */ icon("share", {
  body: `${c(17.5, 5.5, 2.75)}${c(6.25, 12, 2.75)}${c(17.5, 18.5, 2.75)}`,
  bold: p("m8.63 10.63 6.49-3.75M8.63 13.37l6.49 3.75"),
});
export const BroadcastIcon = /* @__PURE__ */ icon("broadcast", {
  bold: `${dot(12, 12, 1.75)}${p(
    "M8.1 8.1a5.5 5.5 0 0 0 0 7.8M15.9 8.1a5.5 5.5 0 0 1 0 7.8M5.3 5.3a9.5 9.5 0 0 0 0 13.4M18.7 5.3a9.5 9.5 0 0 1 0 13.4",
  )}`,
});
export const WifiIcon = /* @__PURE__ */ icon("wifi", { bold: WIFI });
export const WifiOffIcon = /* @__PURE__ */ icon("wifi-off", {
  // A cross, not the strike: a strike leaves only crumbs of the waves.
  bold: `${WIFI_OPEN}${cross(19, 17)}`,
});
export const WifiAlertIcon = /* @__PURE__ */ icon("wifi-alert", {
  bold: `${WIFI_OPEN}${p("M19.5 13v1.75")}${dot(19.5, 19)}`,
});
export const ChatOffIcon = /* @__PURE__ */ icon("chat-off", { body: CHAT, cut: cross(12, 11.25) });
export const ChatPlusIcon = /* @__PURE__ */ icon("chat-plus", { body: CHAT, cut: plus(12, 11.25) });
export const ChatCheckIcon = /* @__PURE__ */ icon("chat-check", { body: CHAT, cut: check(12, 11.5) });
export const ChatQuestionIcon = /* @__PURE__ */ icon("chat-question", {
  body: CHAT,
  cut: `${p("M9.9 9.1a2.1 2.1 0 0 1 4.2.1c0 1.4-2.1 1.5-2.1 2.6")}${dot(12, 15.4)}`,
});
export const ChatAlertIcon = /* @__PURE__ */ icon("chat-alert", { body: CHAT, cut: alert(12, 11.25) });
export const ChatTextIcon = /* @__PURE__ */ icon("chat-text", { body: CHAT, cut: p("M8 9.5h8M8 13.25h4.5") });
export const ChatHeartIcon = /* @__PURE__ */ icon("chat-heart", {
  body: CHAT,
  // Larger than the shared heart, which reads as a dot in here.
  cut: '<path fill="currentColor" d="M12 15s-4.1-2.2-4.1-5a2.2 2.2 0 0 1 4.1-1.1A2.2 2.2 0 0 1 16.1 10c0 2.8-4.1 5-4.1 5z"/>',
});
export const ChatsIcon = /* @__PURE__ */ icon("chats", {
  body: p("M12 9h5.5a3.5 3.5 0 0 1 3.5 3.5v8.25L17.9 19H12a3.5 3.5 0 0 1-3.5-3.5v-3A3.5 3.5 0 0 1 12 9z"),
  bold: p("M3 13.5v-7A3.5 3.5 0 0 1 6.5 3h6a3.5 3.5 0 0 1 3.4 2.25"),
});
export const MailOpenIcon = /* @__PURE__ */ icon("mail-open", {
  body: p("M3 10a3 3 0 0 1 1.35-2.5l6-4a3 3 0 0 1 3.3 0l6 4A3 3 0 0 1 21 10v7.5a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"),
  split: p("m3.3 8.9 7.2 4.9a2.7 2.7 0 0 0 3 0l7.2-4.9"),
  pieces: `${p("M5.25 7.6 10.35 4.1a3 3 0 0 1 3.3 0l5.1 3.5-5.65 3.86a2 2 0 0 1-2.2 0z")}${p("m3 11.1 6.4 4.35a4.6 4.6 0 0 0 5.2 0L21 11.1v6.4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z")}`,
});
export const MailPlusIcon = /* @__PURE__ */ icon("mail-plus", mailBeside(plus(18.25, 18.25)));
export const MailCheckIcon = /* @__PURE__ */ icon("mail-check", mailBeside(check(18.25, 18.25)));
export const MailCloseIcon = /* @__PURE__ */ icon("mail-close", mailBeside(cross(18.25, 18.25)));
export const MailUnreadIcon = /* @__PURE__ */ icon("mail-unread", {
  // Opened only 5.75: the dot is smaller than the other badges.
  body: p("M12.55 18.25H5.5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.96"),
  split: p("m2.5 6.15 7.5 5.1a2.7 2.7 0 0 0 3 0l7.5-5.1"),
  pieces: `${p("M3.7 3.85a3 3 0 0 1 1.8-.6h12a3 3 0 0 1 1.8.6v.7l-6.7 4.56a2 2 0 0 1-2.2 0L3.7 4.55z")}${p("M12.55 18.25H5.5a3 3 0 0 1-3-3V8.57l6.4 4.35a4.6 4.6 0 0 0 5.2 0l6.4-4.35v3.64a5.75 5.75 0 0 0-7.95 6.04z")}`,
  bold: '<circle fill="currentColor" cx="18.75" cy="18" r="2"/>',
});
export const MailsIcon = /* @__PURE__ */ icon("mails", {
  body: r(6.5, 8.5, 14.5, 11.5, 3),
  split: p("m6.5 11 5.7 3.85a2.7 2.7 0 0 0 3.1 0L21 11"),
  pieces: `${p("M8.1 9a3 3 0 0 1 1.4-.5H18a3 3 0 0 1 1.4.5l-4.7 3.2a1.7 1.7 0 0 1-1.9 0z")}${p("m6.5 13.4 4.65 3.15a4.6 4.6 0 0 0 5.2 0L21 13.4V17a3 3 0 0 1-3 3H9.5a3 3 0 0 1-3-3z")}`,
  bold: p("M3 15.5V7.5a3.5 3.5 0 0 1 3.5-3.5H17"),
});
export const PhoneIcon = /* @__PURE__ */ icon("phone", { body: HANDSET });
export const PhoneCallIcon = /* @__PURE__ */ icon("phone-call", {
  body: HANDSET,
  bold: p("M14.5 3.5a6 6 0 0 1 6 6M14.5 7.25a2.25 2.25 0 0 1 2.25 2.25"),
});
export const PhoneIncomingIcon = /* @__PURE__ */ icon("phone-incoming", {
  body: HANDSET,
  bold: p("m20.5 3.5-6 6M14.5 4.75V9.5h4.75"),
});
export const PhoneOutgoingIcon = /* @__PURE__ */ icon("phone-outgoing", {
  body: HANDSET,
  bold: p("m14.5 9.5 6-6M15.75 3.5h4.75v4.75"),
});
export const PhoneOffIcon = /* @__PURE__ */ icon("phone-off", { body: HANDSET, bold: cross(17.5, 6.5) });
export const VoicemailIcon = /* @__PURE__ */ icon("voicemail", {
  bold: `${c(6.5, 12, 3.75)}${c(17.5, 12, 3.75)}${p("M6.5 15.75h11")}`,
});
export const MegaphoneIcon = /* @__PURE__ */ icon("megaphone", {
  body: `${p("M5 8.25h4l9.6-4.1a1 1 0 0 1 1.4.92v12.86a1 1 0 0 1-1.4.92L9 14.75H5a2 2 0 0 1-2-2v-2.5a2 2 0 0 1 2-2z")}${p("M6 14.75l1 4.9a1 1 0 0 0 1 .85h1.5a1 1 0 0 0 1-1.2L9.75 15")}`,
  split: p("M9 8.25v6.5"),
});
export const RssIcon = /* @__PURE__ */ icon("rss", {
  bold: `${dot(5.5, 18.5, 1.75)}${p("M4 11.25A8.75 8.75 0 0 1 12.75 20M4 4a16 16 0 0 1 16 16")}`,
});
export const SatelliteDishIcon = /* @__PURE__ */ icon("satellite-dish", {
  body: p("M5.6 7.6a.9.9 0 0 0-1.5.2 8.75 8.75 0 0 0 12.1 12.1.9.9 0 0 0 .2-1.5z"),
  bold: p("m11 13 3-3M14 6a4 4 0 0 1 4 4M14 2.25A7.75 7.75 0 0 1 21.75 10"),
});
export const AntennaIcon = /* @__PURE__ */ icon("antenna", {
  bold: `${dot(12, 9, 1.75)}${p("M12 9v12M8 21h8M8.25 5.25a5.25 5.25 0 0 0 0 7.5M15.75 5.25a5.25 5.25 0 0 1 0 7.5M5.5 2.5a9.2 9.2 0 0 0 0 13M18.5 2.5a9.2 9.2 0 0 1 0 13")}`,
});
export const SignalIcon = /* @__PURE__ */ icon("signal", { bold: p("M4.5 20v-3M9.5 20v-7M14.5 20V9M19.5 20V4") });
export const SignalOffIcon = /* @__PURE__ */ icon("signal-off", {
  bold: `${p("M4.5 20v-3M9.5 20v-7M14.5 20V9M19.5 20V4")}${cross(6.25, 6.25)}`,
});
export const BluetoothIcon = /* @__PURE__ */ icon("bluetooth", { bold: p("M6.75 7.5 17 16.5l-5 4.5V3l5 4.5-10.25 9") });
export const NfcIcon = /* @__PURE__ */ icon("nfc", {
  bold: p("M6 9.25a5.5 5.5 0 0 1 0 5.5M10.5 6.5a11 11 0 0 1 0 11M15 3.75a16 16 0 0 1 0 16.5"),
});
export const ReplyIcon = /* @__PURE__ */ icon("reply", { body: REPLY });
export const ReplyAllIcon = /* @__PURE__ */ icon("reply-all", {
  body: p(
    "M13.1 5.6v3.65C19.1 9.5 21.85 13 21.85 18.5a.75.75 0 0 1-1.4.4c-1.6-2.9-3.6-4.15-7.35-4.15v3.65a1 1 0 0 1-1.7.7L7.15 12.7a1 1 0 0 1 0-1.4l4.25-6.4a1 1 0 0 1 1.7.7z",
  ),
  bold: p("M6.25 6.25 2.5 12l3.75 5.75"),
});
export const ForwardIcon = /* @__PURE__ */ icon("forward", {
  body: `<g transform="matrix(-1 0 0 1 24 0)">${REPLY}</g>`,
});
export const MailboxIcon = /* @__PURE__ */ icon("mailbox", {
  body: p("M7 6.5h10a4 4 0 0 1 4 4V16H3v-5.5a4 4 0 0 1 4-4z"),
  split: p("M7 6.5a4 4 0 0 1 4 4V16"),
  pieces: p("M3 10.5a3 3 0 0 1 6 0V16H3zM12.25 6.5H17a4 4 0 0 1 4 4V16h-8v-5.5c0-1.5-.3-2.9-.75-4z"),
  bold: p("M14.5 16v5M16 6.5V2.75h3"),
});
