// Shopping and money icons: carts, bags, cards, coins, currencies and what a shop hands over.

// ── Dependencies ──────────────────────────
import { c, dot, icon, p, r } from "../icon";
import { block, check, DISC, FRAME, plus, SEAL } from "../shapes";

// ── Constants ─────────────────────────────
const CART_BAR = p("M2.5 3.5h1.8a1.5 1.5 0 0 1 1.47 1.2L6.3 7.25");
const CART_WHEELS = `${dot(9.25, 20, 1.75)}${dot(17.25, 20, 1.75)}`;
/** The basket opened 7 around a badge centered on (18.25, 5.25). */
const CART_OPEN = "M11.54 7.25H6.3l1.42 7.13a2 2 0 0 0 1.96 1.62h7.7a2 2 0 0 0 1.94-1.5l.64-2.46";
/** A cart with a badge at its upper right. */
const cartBeside = (badge: string) => ({
  body: p(CART_OPEN),
  pieces: p(
    "M11.54 6.88H5.85l1.5 7.57A2.38 2.38 0 0 0 9.68 16h7.7a2.38 2.38 0 0 0 2.31-1.79l.61-2.27a7 7 0 0 1-8.76-5.06z",
  ),
  bold: `${CART_BAR}${CART_WHEELS}${badge}`,
});
const BAG =
  "M7 3h10a2.5 2.5 0 0 1 2.48 2.2l1 12.75A2.75 2.75 0 0 1 17.75 21H6.25a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.5 2.5 0 0 1 7 3z";
/** Its handle, hanging: standing up it would be a padlock's shackle. */
const BAG_HANDLE = p("M8.5 7.75a3.5 3.5 0 0 0 7 0");
/** A dollar sign centered on a point, small enough for a coin or a page. */
const dollar = (x: number, y: number) =>
  p(
    `M${x + 2.6} ${y - 2.1}c-.35-.9-1.3-1.4-2.6-1.4-1.6 0-2.7.7-2.7 1.8 0 2.7 5.4.7 5.4 3.4 0 1.1-1.1 1.8-2.7 1.8-1.3 0-2.3-.5-2.65-1.4M${x} ${y - 4.75}v1.25M${x} ${y + 3.5}v1.25`,
  );

// ── Public API ────────────────────────────
export const CartIcon = /* @__PURE__ */ icon("cart", {
  body: p("M6.3 7.25h13.6a1 1 0 0 1 .97 1.25l-1.55 6a2 2 0 0 1-1.94 1.5h-7.7a2 2 0 0 1-1.96-1.62z"),
  // As far out as the heavier bar it hangs on.
  pieces: p(
    "M5.85 6.88H19.9a1.38 1.38 0 0 1 1.35 1.7l-1.55 6A2.38 2.38 0 0 1 17.38 16h-7.7a2.38 2.38 0 0 1-2.33-1.55z",
  ),
  bold: `${CART_BAR}${CART_WHEELS}`,
});
export const CartPlusIcon = /* @__PURE__ */ icon("cart-plus", cartBeside(plus(18.25, 5.25)));
export const CartCheckIcon = /* @__PURE__ */ icon("cart-check", cartBeside(check(18.25, 5.25)));
export const BagIcon = /* @__PURE__ */ icon("bag", { body: p(BAG), cut: BAG_HANDLE });
export const BagCheckIcon = /* @__PURE__ */ icon("bag-check", {
  body: p(
    "M10.25 20.5H5.75a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.25 2.25 0 0 1 6.25 2.5h8a2.25 2.25 0 0 1 2.23 2.2l.5 6.2",
  ),
  pieces: p(
    "M10.25 20.5H5.75a2.75 2.75 0 0 1-2.73-3.05l1-12.75A2.25 2.25 0 0 1 6.25 2.5h8a2.25 2.25 0 0 1 2.23 2.2l.5 6.2a7.75 7.75 0 0 0-6.73 9.6z",
  ),
  cut: p("M7.25 7.25a3 3 0 0 0 6 0"),
  bold: check(17.75, 18.25),
});
export const BasketIcon = /* @__PURE__ */ icon("basket", {
  body: p("M4.25 10.25h15.5l-1.5 8.6a2 2 0 0 1-1.97 1.65H7.72a2 2 0 0 1-1.97-1.65z"),
  cut: p("M9.75 14v2.75M14.25 14v2.75"),
  bold: p("M2.5 10.25h19M6.75 10.25l3-6.5M17.25 10.25l-3-6.5"),
});
export const CreditCardIcon = /* @__PURE__ */ icon("credit-card", {
  body: FRAME,
  split: p("M3 9.75h18"),
  pieces: `${block(3, 4.5, 18, 3.25, [3, 3, 0.5, 0.5])}${block(3, 11.5, 18, 8, [0.5, 0.5, 3, 3])}`,
  cut: p("M7 15.25h4.5"),
});
export const WalletIcon = /* @__PURE__ */ icon("wallet", {
  // The flap stays an outline in the solid drawing: filled, it would melt into the wallet.
  body: `<path fill="none" d="M5.5 9l10.2-5.15a1.5 1.5 0 0 1 2.1.95L18.6 9"/>${r(3, 9, 18, 11.5, 3)}`,
  cut: dot(16.5, 14.75, 1.75),
});
export const CoinIcon = /* @__PURE__ */ icon("coin", { body: DISC, cut: dollar(12, 12) });
export const CoinsIcon = /* @__PURE__ */ icon("coins", {
  body: `${c(9, 15, 6)}${p("M8.6 5.05A6 6 0 1 1 18.95 15.4")}`,
  pieces: `${c(9, 15, 6)}${p("M8.63 5.26A6 6 0 1 1 18.74 15.37 9.75 9.75 0 0 0 8.63 5.26z")}`,
  cut: p("M8.25 13.35l1-.6v4.5M7.9 17.25h2.7"),
});
export const BanknoteIcon = /* @__PURE__ */ icon("banknote", {
  body: r(2.5, 6, 19, 12, 3),
  hole: c(12, 12, 2.5),
  cut: `${dot(5.95, 12)}${dot(18.05, 12)}`,
});
export const PiggyBankIcon = /* @__PURE__ */ icon("piggy-bank", {
  body: p(
    "M11.3 5.75h2.9c.8-.95 1.9-1.55 3.35-1.65v3.2c.8.65 1.45 1.45 1.85 2.45h1.4a.75.75 0 0 1 .75.75v3.25a.75.75 0 0 1-.75.75h-1.5a6.5 6.5 0 0 1-2.1 2.4V19a1 1 0 0 1-1 1h-1.65a1 1 0 0 1-1-1V17.75H10.3V19a1 1 0 0 1-1 1H7.7a1 1 0 0 1-1-1v-2.3A6.25 6.25 0 0 1 11.3 5.75z",
  ),
  cut: `${dot(15.1, 10.6, 1.75)}${p("M9 9.75h1.75")}`,
  bold: p("M4.55 11.4c-1-.15-1.5-.85-1.5-1.9"),
});
export const DollarIcon = /* @__PURE__ */ icon("dollar", {
  bold: p(
    "M17.25 8.5c-.55-1.9-2.5-3-5.25-3-3 0-5.25 1.3-5.25 3.4C6.75 13.5 17.25 10.5 17.25 15.1c0 2.1-2.25 3.4-5.25 3.4-2.75 0-4.7-1.1-5.25-3M12 2.75v18.5",
  ),
});
export const EuroIcon = /* @__PURE__ */ icon("euro", {
  bold: p("M19.75 6.25a7.75 7.75 0 1 0 0 11.5M3.75 10H14M3.75 14h8.5"),
});
export const PoundIcon = /* @__PURE__ */ icon("pound", {
  bold: p("M17.5 6.75a4.5 4.5 0 0 0-8.5 2v4.25c0 3-.75 5.25-2.75 7.25h11.5M5.75 12.75h8.5"),
});
export const YenIcon = /* @__PURE__ */ icon("yen", {
  bold: p("M5.5 3.5 12 11.5l6.5-8M12 11.5v9M7 12.25h10M7 16.25h10"),
});
export const DiscountIcon = /* @__PURE__ */ icon("discount", {
  body: SEAL,
  cut: `${p("M15 9l-6 6")}${dot(8.75, 9, 1.75)}${dot(15.25, 15, 1.75)}`,
});
export const CashRegisterIcon = /* @__PURE__ */ icon("cash-register", {
  body: `${r(5, 2.75, 9, 4, 1)}${p("M6.1 9.5h11.8a1.5 1.5 0 0 1 1.46 1.15L20.5 15.5v2.75a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5V15.5l1.14-4.85A1.5 1.5 0 0 1 6.1 9.5z")}`,
  split: p("M3.5 16.25h17"),
  pieces: `${r(5, 2.75, 9, 4, 1)}${p("M6.1 9.5h11.8a1.5 1.5 0 0 1 1.46 1.15l.8 3.4H3.84l.8-3.4A1.5 1.5 0 0 1 6.1 9.5z")}${block(3.5, 17.6, 17, 3.15, [0.5, 0.5, 2, 2])}`,
  cut: `${dot(8, 12.5)}${dot(12, 12.5)}${dot(16, 12.5)}`,
  bold: p("M9.5 6.75V9.5"),
});
export const RefundIcon = /* @__PURE__ */ icon("refund", {
  body: p("M5 6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v15l-2.35-2-2.3 2L12 19l-2.35 2-2.3-2L5 21z"),
  cut: p("M8.35 9.4h4a3.15 3.15 0 0 1 0 6.3H8.75M11.25 6.5l-2.9 2.9 2.9 2.9"),
});
export const InvoiceIcon = /* @__PURE__ */ icon("invoice", { body: r(5, 3, 14, 18, 3), cut: dollar(12, 12) });
