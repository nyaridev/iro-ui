// One order of Kiln Lane's in a sheet: what's in it, what it cost, where it goes, how far it has come, and the button
// for its next step.

// ── Dependencies ──────────────────────────
import { Badge, Button, Icon, Notice, PropertyList, Sheet, Timeline, type TimelineItem } from "../../../src";
import { PrinterIcon } from "../../../src/icons";
import { type Order, type OrderStatus, STATUSES, shortDate, subtotal, total } from "../kilnOrders";
import { potPhoto } from "../potPhoto";

// ── Constants ─────────────────────────────
const STEPS: OrderStatus[] = ["new", "packing", "sent", "delivered"];
const SAID: Record<OrderStatus, string> = {
  new: "Order placed",
  packing: "Packing started",
  sent: "Handed to the carrier",
  delivered: "Delivered",
};
/** What moves an order on from each status. */
export const NEXT: Partial<Record<OrderStatus, { to: OrderStatus; label: string }>> = {
  new: { to: "packing", label: "Start packing" },
  packing: { to: "sent", label: "Mark as sent" },
  sent: { to: "delivered", label: "Mark as delivered" },
};

// ── Types ─────────────────────────────────
interface OrderSheetProps {
  /** The order shown; it stays on screen while the sheet closes. */
  order: Order;
  open: boolean;
  onClose: () => void;
  onMove: (to: OrderStatus) => void;
  onPrint: () => void;
}

// ── Public API ────────────────────────────
/** An order's details. */
export function OrderSheet({ order, open, onClose, onMove, onPrint }: OrderSheetProps) {
  const next = NEXT[order.status];
  const reached = STEPS.indexOf(order.status);
  const steps: TimelineItem[] = STEPS.slice(0, reached + 1).map((step, index) => ({
    id: step,
    title: SAID[step],
    time: index === 0 ? shortDate(order.placed) : undefined,
    tone: index === reached ? STATUSES[step].tone : "neutral",
  }));

  return (
    <Sheet title={`Order ${order.id}`} open={open} onOpenChange={(to) => to || onClose()}>
      <div className="tpl-orders-sheet">
        <div className="tpl-orders-picked">
          {next ? (
            <Button variant="primary" onClick={() => onMove(next.to)}>
              {next.label}
            </Button>
          ) : null}
          <Button icon={<Icon icon={PrinterIcon} />} onClick={onPrint}>
            Print label
          </Button>
          <Badge tone={STATUSES[order.status].tone}>{STATUSES[order.status].label}</Badge>
        </div>
        {order.note ? <Notice title="Note from the customer">{order.note}</Notice> : null}
        <ul className="tpl-orders-items">
          {order.items.map(({ name, option, piece, glaze, price, count }) => (
            <li key={`${name} ${glaze}`}>
              <img src={potPhoto(piece, glaze)} alt="" />
              <div>
                <strong>{name}</strong>
                <span>
                  {option}, {count} × ${price}
                </span>
              </div>
              <b>${price * count}</b>
            </li>
          ))}
        </ul>
        <dl className="tpl-orders-sum">
          <div>
            <dt>Pieces</dt>
            <dd>${subtotal(order)}</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd>{order.shipping === 0 ? "Pickup" : `$${order.shipping}`}</dd>
          </div>
          <div>
            <dt>Paid</dt>
            <dd>${total(order)}</dd>
          </div>
        </dl>
        <PropertyList
          properties={[
            { label: "Customer", value: order.customer },
            { label: "Email", value: order.email, copy: order.email },
            { label: "Ship to", value: order.address, copy: order.shipping === 0 ? undefined : order.address },
          ]}
        />
        <section>
          <h3>So far</h3>
          <Timeline items={steps} />
        </section>
      </div>
    </Sheet>
  );
}
