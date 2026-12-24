// The cart: how many of each piece, by its id, and what that comes to.

// ── Dependencies ──────────────────────────
import { type Ware, wareBy } from "./data";

// ── Types ─────────────────────────────────
/** Pieces by id, in the order they were added. */
export type Cart = Record<string, number>;

// ── Public API ────────────────────────────
/** The cart's lines. */
export const linesOf = (cart: Cart) => Object.entries(cart).map(([id, count]) => ({ ware: wareBy(id), count }));

/** How many pieces are in it. */
export const countOf = (cart: Cart) => Object.values(cart).reduce((sum, count) => sum + count, 0);

/** What its pieces cost, before shipping. */
export const priceOf = (cart: Cart) => linesOf(cart).reduce((sum, { ware, count }) => sum + ware.price * count, 0);

/** How many of a piece are left to add. */
export const leftOf = (ware: Ware, cart: Cart) => ware.stock - (cart[ware.id] ?? 0);

/** The cart without a piece. */
export const without = (cart: Cart, id: string): Cart =>
  Object.fromEntries(Object.entries(cart).filter(([each]) => each !== id));
