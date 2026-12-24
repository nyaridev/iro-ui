// Kiln Lane's shop orders, shared by Orders and Inbox, so a customer's mail and the order it's about agree.

// ── Dependencies ──────────────────────────
import type { Glaze, Piece } from "./potPhoto";

// ── Types ─────────────────────────────────
export type OrderStatus = "new" | "packing" | "sent" | "delivered";

export interface OrderItem {
  name: string;
  option: string;
  piece: Piece;
  glaze: Glaze;
  price: number;
  count: number;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  address: string;
  status: OrderStatus;
  /** "YYYY-MM-DD". */
  placed: string;
  items: OrderItem[];
  /** Dollars; 0 when it's picked up at the studio. */
  shipping: number;
  note?: string;
}

// ── Constants ─────────────────────────────
/** Fixed, like the studio's calendar in Bookings. */
export const TODAY = "2026-11-11";

export const STATUSES: Record<OrderStatus, { label: string; tone: "accent" | "warning" | "info" | "success" }> = {
  new: { label: "New", tone: "accent" },
  packing: { label: "Packing", tone: "warning" },
  sent: { label: "Sent", tone: "info" },
  delivered: { label: "Delivered", tone: "success" },
};

// ── Private helpers ───────────────────────
const mug = (glaze: Glaze, count = 1): OrderItem => ({
  name: "Tide line mug",
  option: `12 oz, ${glaze}`,
  piece: "mug",
  glaze,
  price: 38,
  count,
});
const bowl = (glaze: Glaze, count = 1): OrderItem => ({
  name: "Breakfast bowl",
  option: glaze,
  piece: "bowl",
  glaze,
  price: 42,
  count,
});
const plate = (glaze: Glaze, count = 1): OrderItem => ({
  name: "Side plate",
  option: glaze,
  piece: "plate",
  glaze,
  price: 30,
  count,
});
const vase = (glaze: Glaze, count = 1): OrderItem => ({
  name: "Bud vase",
  option: glaze,
  piece: "vase",
  glaze,
  price: 46,
  count,
});

const order = (
  id: string,
  customer: string,
  city: string,
  status: OrderStatus,
  placed: string,
  items: OrderItem[],
  more: Partial<Order> = {},
): Order => ({
  id,
  customer,
  email: `${customer.split(" ")[0].toLowerCase()}@example.com`,
  address: city,
  status,
  placed,
  items,
  shipping: 9,
  ...more,
});

const dayMonth = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

// ── Public API ────────────────────────────
export const ORDERS: Order[] = [
  order("1058", "Ella Brandt", "14 Quay St, Portland, ME", "new", TODAY, [mug("tide", 2)]),
  order("1057", "Daniel Osei", "220 Alder Ave, Eugene, OR", "new", TODAY, [mug("iron", 2), bowl("iron")]),
  order("1056", "Grace Lim", "Pickup at the studio", "new", "2026-11-10", [vase("oat")], {
    shipping: 0,
    note: "Picking it up after Saturday's class",
  }),
  order("1055", "Owen Price", "8 Mill Ln, Asheville, NC", "new", "2026-11-10", [bowl("tide", 4)], {
    note: "It's a gift, please leave the prices out",
  }),
  order("1054", "Lucia Ferri", "31 Elm Ct, Madison, WI", "packing", "2026-11-09", [plate("oat", 6)]),
  order("1053", "Sam Okafor", "507 Pine St, Seattle, WA", "packing", "2026-11-09", [mug("oat"), mug("tide")]),
  order("1052", "Jonas Weber", "76 Harbor Rd, Salem, MA", "sent", "2026-11-07", [vase("iron"), plate("iron", 2)]),
  order("1051", "Fatima Zahra", "19 Orchard Way, Ithaca, NY", "sent", "2026-11-06", [bowl("oat", 2)]),
  order("1050", "Ben Whitlock", "4 Canal St, Richmond, VA", "sent", "2026-11-06", [mug("tide", 4), plate("tide", 4)]),
  order("1049", "Aiko Tanabe", "62 Cedar Dr, Boulder, CO", "delivered", "2026-11-03", [plate("tide", 4)]),
  order("1048", "Carla Mendes", "11 Bay View, Santa Cruz, CA", "delivered", "2026-11-02", [vase("tide")]),
  order("1047", "Hugo Martel", "90 Main St, Burlington, VT", "delivered", "2026-11-01", [bowl("oat", 2)]),
  order("1041", "Nora Lindqvist", "27 Birch St, Duluth, MN", "delivered", "2026-10-28", [mug("tide", 2)]),
];

export const orderBy = (id: string) => ORDERS.find((each) => each.id === id);
export const subtotal = ({ items }: Order) => items.reduce((sum, { price, count }) => sum + price * count, 0);
export const total = (each: Order) => subtotal(each) + each.shipping;
export const pieces = ({ items }: Order) => items.reduce((sum, { count }) => sum + count, 0);
/** "Today", or "Nov 9". */
export const shortDate = (date: string) => (date === TODAY ? "Today" : dayMonth.format(new Date(`${date}T00:00Z`)));
