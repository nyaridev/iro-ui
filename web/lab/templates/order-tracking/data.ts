// Template data: Order tracking. Three orders of one customer: one on the road, one waiting for the kiln, one delivered.
// The one on the road is the order 1052 that Orders shows, seen from the other side.

// ── Dependencies ──────────────────────────
import { ORDERS, type OrderItem, TODAY } from "../kilnOrders";
import { WARES } from "../shop/data";
import type { Shape } from "../shop/pots";

// ── Types ─────────────────────────────────
export type Stage = "road" | "kiln" | "delivered";

export interface Step {
  id: string;
  title: string;
  time: string;
  description?: string;
  state: "done" | "now" | "next";
}

export interface Item {
  shape: Shape;
  glaze: OrderItem["glaze"];
  name: string;
  price: number;
  count: number;
}

export interface TrackedOrder {
  id: string;
  stage: Stage;
  /** In the list of orders. */
  status: string;
  heading: string;
  line: string;
  items: Item[];
  shipping: number;
  steps: Step[];
  /** The days it can be moved to: the first and the last, "YYYY-MM-DD". */
  movable?: [string, string];
}

/** What the customer changed about a delivery. */
export type Change = { kind: "day"; day: string } | { kind: "neighbor"; name: string; door: string };

/** What the customer said about a broken piece, and what the studio does about it. */
export interface Report {
  pieces: { item: Item; count: number }[];
  damage: string;
  fix: "new" | "refund";
}

/** A stop on the way, where it lies on RouteMap's 800 by 400 map. */
export interface Stop {
  id: string;
  town: string;
  x: number;
  y: number;
  /** The road from the stop before. */
  road?: string;
}

// ── Constants ─────────────────────────────
const SENT = ORDERS.find(({ id }) => id === "1052") ?? ORDERS[0];
export const CUSTOMER = SENT.customer;
export const ADDRESS = SENT.address;
export const CARRIER = "Bay Road Parcels";

/** The stops of order 1052, by the ids of its steps. */
export const STOPS: Stop[] = [
  { id: "studio", town: "Hudson", x: 91, y: 216 },
  { id: "albany", town: "Albany", x: 96, y: 120, road: "M91 216C106 190 82 152 96 120" },
  {
    id: "springfield",
    town: "Springfield",
    x: 304,
    y: 252,
    road: "M96 120C122 148 146 192 180 208S252 234 304 252",
  },
  { id: "worcester", town: "Worcester", x: 445, y: 214, road: "M304 252C342 252 370 228 400 225S430 222 445 214" },
  { id: "door", town: "Salem", x: 605, y: 151, road: "M445 214C482 202 500 186 540 181S590 170 605 151" },
];

// ── Private helpers ───────────────────────
const item = (id: string, count: number): Item => {
  const { shape, glaze, name, price } = WARES.find((ware) => ware.id === id) ?? WARES[0];
  return { shape, glaze, name, price, count };
};

const dayName = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

// ── Public API ────────────────────────────
export { TODAY };

export const TRACKED: TrackedOrder[] = [
  {
    id: SENT.id,
    stage: "road",
    status: "On its way",
    heading: "Arrives tomorrow, 13:00 to 17:00",
    line: `Order ${SENT.id} left Springfield yesterday and reached Worcester at 10:30 today.`,
    items: SENT.items.map(({ name, glaze, price, count }) => ({
      shape: WARES.find((ware) => ware.name === name)?.shape ?? "vase",
      name,
      glaze,
      price,
      count,
    })),
    shipping: SENT.shipping,
    movable: ["2026-11-13", "2026-11-21"],
    steps: [
      { id: "studio", title: "Packed in Hudson", time: "Sun, 15:10", description: "At the studio", state: "done" },
      { id: "albany", title: "Albany", time: "Mon, 18:40", description: "Picked up by the carrier", state: "done" },
      { id: "springfield", title: "Springfield", time: "Tue, 09:15", description: "Changed trucks", state: "done" },
      { id: "worcester", title: "Worcester", time: "Today, 10:30", description: "Leaves again tonight", state: "now" },
      { id: "door", title: "Your door in Salem", time: "Tomorrow", state: "next" },
    ],
  },
  {
    id: "1046",
    stage: "kiln",
    status: "In the kiln on Nov 20",
    heading: "Goes into the kiln on Fri, Nov 20",
    line: "Order 1046 is thrown, dry and through its first firing. Glazing comes next.",
    items: [item("jug tide", 1), item("mug iron", 2)],
    shipping: 9,
    movable: ["2026-11-28", "2026-12-12"],
    steps: [
      { id: "thrown", title: "Thrown on the wheel", time: "Nov 3", state: "done" },
      { id: "first", title: "First firing", time: "Nov 8", description: "Bare clay, pink and porous", state: "now" },
      { id: "glazed", title: "Dipped in glaze", time: "Nov 18", state: "next" },
      { id: "fired", title: "Second firing", time: "Nov 20", description: "Two days to heat and cool", state: "next" },
      { id: "sent", title: "Packed and sent", time: "Nov 24", state: "next" },
      { id: "door", title: "Your door in Salem", time: "Nov 28", state: "next" },
    ],
  },
  {
    id: "1038",
    stage: "delivered",
    status: "Delivered on Oct 22",
    heading: "Delivered on Thu, Oct 22",
    line: "Order 1038 was left on your doormat at 14:20.",
    items: [item("bowl oat", 2), item("tumbler oat", 2)],
    shipping: 9,
    steps: [
      { id: "ordered", title: "Ordered", time: "Oct 17", state: "done" },
      { id: "studio", title: "Packed in Hudson", time: "Oct 18", state: "done" },
      { id: "road", title: "On the road", time: "Oct 20", state: "done" },
      { id: "door", title: "Your door in Salem", time: "Oct 22, 14:20", state: "now" },
    ],
  },
];

export const paidFor = ({ items, shipping }: TrackedOrder) =>
  items.reduce((sum, { price, count }) => sum + price * count, shipping);

/** "Sat, Nov 14". */
export const longDay = (day: string) => dayName.format(Date.parse(day));

/** The carrier rests on Sundays. */
export const isSunday = (day: string) => new Date(day).getUTCDay() === 0;

/** "Breakfast bowl in oat". */
export const nameOf = ({ name, glaze }: Item) => `${name} in ${glaze}`;

/** "1 bud vase and 2 side plates". */
export const listed = (pieces: { item: Item; count: number }[]) =>
  pieces.map(({ item: { name }, count }) => `${count} ${name.toLowerCase()}${count === 1 ? "" : "s"}`).join(" and ");

/** What a report's pieces cost. */
export const worthOf = (pieces: { item: Item; count: number }[]) =>
  pieces.reduce((sum, { item: { price }, count }) => sum + price * count, 0);
