// Template data: Checkout. What the form asks for and what makes each answer right, the ways to get the pots home, the
// discount codes, and the sum. The one card it takes is made up.

// ── Dependencies ──────────────────────────
import { type Cart, priceOf } from "../shop/cart";
import { looksLikeEmail, SHIPPING } from "../shop/data";

// ── Types ─────────────────────────────────
export type FieldName =
  "email" | "name" | "address" | "extra" | "city" | "state" | "zip" | "holder" | "card" | "expiry" | "cvc";
export type Answers = Record<FieldName, string>;
export type Way = "ship" | "pickup";
export type Paying = "card" | "studio";

export interface Code {
  code: string;
  /** Percent off the pieces. */
  off: number;
}

// ── Constants ─────────────────────────────
/** The next number after the newest in kilnOrders.ts. */
export const ORDER_ID = "1059";
export const WRAP_PRICE = 6;
export const NOTE_LENGTH = 120;

export const STARTED: Cart = { "mug tide": 2, "jug oat": 1, "teapot iron": 1 };
export const BLANK: Answers = {
  email: "",
  name: "",
  address: "",
  extra: "",
  city: "",
  state: "",
  zip: "",
  holder: "",
  card: "",
  expiry: "",
  cvc: "",
};

/** Made up, and like no real card, so nobody types their own. */
export const TEST_CARD = "0000 0000 0000 0000";
const DECLINED_CARD = "0000 0000 0000 0002";

/** The studio needs a day to pack, and is closed on Mondays. */
export const PICKUP_DAYS = [
  { value: "Fri, Nov 13", label: "Fri 13" },
  { value: "Sat, Nov 14", label: "Sat 14" },
  { value: "Sun, Nov 15", label: "Sun 15" },
];

const STATE_NAMES =
  "Alabama,Alaska,Arizona,Arkansas,California,Colorado,Connecticut,Delaware,District of Columbia,Florida,Georgia,Hawaii,Idaho,Illinois,Indiana,Iowa,Kansas,Kentucky,Louisiana,Maine,Maryland,Massachusetts,Michigan,Minnesota,Mississippi,Missouri,Montana,Nebraska,Nevada,New Hampshire,New Jersey,New Mexico,New York,North Carolina,North Dakota,Ohio,Oklahoma,Oregon,Pennsylvania,Rhode Island,South Carolina,South Dakota,Tennessee,Texas,Utah,Vermont,Virginia,Washington,West Virginia,Wisconsin,Wyoming";
export const STATES = STATE_NAMES.split(",").map((name) => ({ value: name, label: name }));

// ── Private helpers ───────────────────────
const digits = (text: string) => text.replace(/\D/g, "");

const CHECKS: Record<FieldName, (text: string) => string | undefined> = {
  email: (text) =>
    text === ""
      ? "Enter an email, the receipt goes there"
      : looksLikeEmail(text)
        ? undefined
        : "Enter it in full, like name@example.com",
  name: (text) => (text === "" ? "Enter who it's for" : undefined),
  address: (text) =>
    text === "" ? "Enter a street and number" : /\d/.test(text) ? undefined : "Add the house number too",
  extra: () => undefined,
  city: (text) => (text === "" ? "Enter a city" : undefined),
  state: (text) => (text === "" ? "Pick a state" : undefined),
  zip: (text) => (/^\d{5}$/.test(text) ? undefined : "A ZIP code has 5 digits"),
  holder: (text) => (text === "" ? "Enter the name on the card" : undefined),
  card: (text) => {
    const missing = 16 - digits(text).length;
    if (missing === 16) return "Enter the card's number";
    if (missing > 0) return `${missing} ${missing === 1 ? "digit is" : "digits are"} missing`;
    return text === TEST_CARD || text === DECLINED_CARD ? undefined : "This demo only takes its own test card";
  },
  expiry: (text) => {
    const [month, year] = text.split("/").map(Number);
    if (!year || text.length < 5 || month < 1 || month > 12) return "Enter it as MM/YY";
    // The studio's calendar stands in November 2026.
    return year * 12 + month < 26 * 12 + 11 ? "This card has run out" : undefined;
  },
  cvc: (text) => (/^\d{3}$/.test(text) ? undefined : "It's the 3 digits on the back"),
};

// ── Public API ────────────────────────────
/** The fields this order needs, in the order the form shows them. */
export const neededFor = (way: Way, paying: Paying): FieldName[] => [
  "email",
  "name",
  ...(way === "ship" ? (["address", "city", "state", "zip"] as const) : []),
  ...(paying === "card" ? (["holder", "card", "expiry", "cvc"] as const) : []),
];

/** What's wrong with an answer, or nothing. */
export const problemWith = (field: FieldName, answers: Answers) => CHECKS[field](answers[field].trim());

/** The text a field keeps of what was typed: digits in fours, a slash after the month. */
export function tidied(field: FieldName, text: string): string {
  if (field === "card")
    return (
      digits(text)
        .slice(0, 16)
        .match(/.{1,4}/g) ?? []
    ).join(" ");
  if (field === "expiry") {
    const kept = digits(text).slice(0, 4);
    return kept.length > 2 ? `${kept.slice(0, 2)}/${kept.slice(2)}` : kept;
  }
  if (field === "zip") return digits(text).slice(0, 5);
  if (field === "cvc") return digits(text).slice(0, 3);
  return text;
}

export const isDeclined = ({ card }: Answers) => card === DECLINED_CARD;

/** A typed discount code, or why it doesn't work. */
export function readCode(text: string): Code | string {
  const code = text.trim().toUpperCase();
  if (code === "") return "Enter a code first";
  if (code === "FIRSTPOT") return { code, off: 10 };
  if (code === "AUTUMN") return "AUTUMN ended on Oct 31";
  return `${code} isn't one of our codes`;
}

/** What an order comes to, line by line. */
export function sumOf(cart: Cart, way: Way, wrapped: boolean, code: Code | undefined) {
  const pieces = priceOf(cart);
  const discount = code ? (pieces * code.off) / 100 : 0;
  const wrap = wrapped ? WRAP_PRICE : 0;
  const shipping = way === "ship" ? SHIPPING : 0;
  return { pieces, discount, wrap, shipping, total: pieces - discount + wrap + shipping };
}

/** "$18.20". */
export const money = (dollars: number) => `$${dollars.toFixed(2)}`;
