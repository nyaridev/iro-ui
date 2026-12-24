// Template data: Shop. Every piece Kiln Lane sells in every glaze, with what's left of it. Checkout and Order tracking
// sell and send the same ones.

// ── Dependencies ──────────────────────────
import type { Glaze } from "../potPhoto";
import type { Shape } from "./pots";

// ── Types ─────────────────────────────────
export type Kind = "drink" | "bowl" | "plate" | "vase" | "pour";

export interface Ware {
  id: string;
  name: string;
  kind: Kind;
  shape: Shape;
  glaze: Glaze;
  /** Dollars. */
  price: number;
  /** What it holds or measures. */
  size: string;
  about: string;
  stock: number;
  /** It's in the next firing and can be bought from FIRING on. */
  firing?: boolean;
}

/** One product, in the glazes it comes in. */
export interface Product {
  shape: Shape;
  wares: Ware[];
}

export type Sort = "featured" | "low" | "high" | "name";

// ── Constants ─────────────────────────────
/** The next firing, as the product page says. */
export const FIRING = "Nov 20";
export const SHIPPING = 9;

export const GLAZES: { value: Glaze; label: string }[] = [
  { value: "tide", label: "Tide" },
  { value: "oat", label: "Oat" },
  { value: "iron", label: "Iron" },
];

export const KINDS: { value: Kind | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "drink", label: "Mugs" },
  { value: "bowl", label: "Bowls" },
  { value: "plate", label: "Plates" },
  { value: "vase", label: "Vases" },
  { value: "pour", label: "Jugs and teapots" },
];

export const SORTS: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "low", label: "Lowest price" },
  { value: "high", label: "Highest price" },
  { value: "name", label: "Name" },
];

const FAMILIES = {
  mug: {
    name: "Tide line mug",
    kind: "drink",
    price: 38,
    size: "12 oz, 4 in tall",
    about: "The glaze stops where the tide would, and the clay below stays bare.",
  },
  tumbler: {
    name: "Water tumbler",
    kind: "drink",
    price: 24,
    size: "7 oz, 3 in tall",
    about: "Thin at the lip and heavy at the foot, for the table or the bathroom sink.",
  },
  bowl: {
    name: "Breakfast bowl",
    kind: "bowl",
    price: 42,
    size: "20 oz, 6 in across",
    about: "Deep enough for porridge with everything on it.",
  },
  serving: {
    name: "Serving bowl",
    kind: "bowl",
    price: 84,
    size: "2 qt, 8 in across",
    about: "One salad for four, or all the clementines.",
  },
  plate: {
    name: "Side plate",
    kind: "plate",
    price: 30,
    size: "6 in across",
    about: "Dipped at an angle, so every one has its own shoreline.",
  },
  vase: {
    name: "Bud vase",
    kind: "vase",
    price: 46,
    size: "5 in tall",
    about: "Holds one stem upright, or three that lean.",
  },
  bottle: {
    name: "Bottle vase",
    kind: "vase",
    price: 88,
    size: "7 in tall",
    about: "Thrown in one pull, with a neck the width of a thumb.",
  },
  jug: {
    name: "Pouring jug",
    kind: "pour",
    price: 64,
    size: "28 oz, 5 in tall",
    about: "The lip is pulled by hand, so it pours without a drip.",
  },
  teapot: {
    name: "Two-cup teapot",
    kind: "pour",
    price: 96,
    size: "18 oz, with a strainer inside",
    about: "The lid locks with a quarter turn and stays put while you pour.",
  },
} as const satisfies Record<Shape, Pick<Ware, "name" | "kind" | "price" | "size" | "about">>;

// ── Private helpers ───────────────────────
const ware = (shape: Shape, glaze: Glaze, stock: number, firing?: boolean): Ware => ({
  id: `${shape} ${glaze}`,
  shape,
  glaze,
  stock,
  firing,
  ...FAMILIES[shape],
});

// ── Public API ────────────────────────────
/** Every product in every glaze, the featured ones first. */
export const WARES: Ware[] = [
  ware("bottle", "iron", 1),
  ware("mug", "tide", 9),
  ware("mug", "oat", 4),
  ware("mug", "iron", 0, true),
  ware("bowl", "oat", 5),
  ware("plate", "tide", 7),
  ware("tumbler", "tide", 12),
  ware("teapot", "iron", 2),
  ware("jug", "oat", 3),
  ware("vase", "iron", 3),
  ware("serving", "tide", 2),
  ware("tumbler", "oat", 8),
  ware("plate", "oat", 4),
  ware("vase", "tide", 1),
  ware("bowl", "tide", 2),
  ware("jug", "tide", 0, true),
  ware("bottle", "oat", 0),
  ware("teapot", "oat", 1),
  ware("vase", "oat", 6),
  ware("bowl", "iron", 1),
  ware("tumbler", "iron", 0, true),
  ware("plate", "iron", 6),
];

export const wareBy = (id: string): Ware => WARES.find((each) => each.id === id) ?? WARES[0];

/** Wares put together by product, in the order each product first comes up. */
export function productsOf(wares: Ware[]): Product[] {
  const shapes = [...new Set(wares.map(({ shape }) => shape))];
  const inOrder = (a: Ware, b: Ware) =>
    GLAZES.findIndex(({ value }) => value === a.glaze) - GLAZES.findIndex(({ value }) => value === b.glaze);
  return shapes.map((shape) => ({ shape, wares: wares.filter((each) => each.shape === shape).sort(inOrder) }));
}

export const glazeLabel = (glaze: Glaze) => GLAZES.find(({ value }) => value === glaze)?.label ?? glaze;

/** "1 piece", "3 pieces". */
export const countPieces = (count: number) => `${count} ${count === 1 ? "piece" : "pieces"}`;

/** "1 product", "9 products". */
export const countProducts = (count: number) => `${count} ${count === 1 ? "product" : "products"}`;

export const looksLikeEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(text.trim());
