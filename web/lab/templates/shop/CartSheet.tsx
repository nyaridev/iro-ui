// The cart in a sheet: each piece with how many, what it comes to, and the way to paying for it.

// ── Dependencies ──────────────────────────
import { useEffect, useState } from "react";
import { Button, EmptyState, Icon, IconButton, NumberField, Sheet, toast } from "../../../src";
import { BagIcon, TrashIcon } from "../../../src/icons";
import { type Cart, countOf, linesOf, priceOf } from "./cart";
import { countPieces, glazeLabel, SHIPPING } from "./data";
import { potShot } from "./pots";

// ── Constants ─────────────────────────────
/** How long the shop's server takes to answer. */
const LEAVING_MS = 900;

// ── Types ─────────────────────────────────
interface CartSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cart: Cart;
  onCount: (id: string, count: number) => void;
  onRemove: (id: string) => void;
}

// ── Public API ────────────────────────────
/** The cart. */
export function CartSheet({ open, onOpenChange, cart, onCount, onRemove }: CartSheetProps) {
  const [leaving, setLeaving] = useState(false);
  const lines = linesOf(cart);
  const pieces = countOf(cart);

  const total = priceOf(cart) + SHIPPING;

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => {
      setLeaving(false);
      onOpenChange(false);
      toast({ title: "On to payment", description: `${countPieces(pieces)}, $${total}`, tone: "success" });
    }, LEAVING_MS);
    return () => clearTimeout(timer);
  }, [leaving, onOpenChange, pieces, total]);

  return (
    <Sheet title="Your cart" open={open} onOpenChange={onOpenChange}>
      {pieces === 0 ? (
        <EmptyState
          title="Your cart is empty"
          icon={<Icon icon={BagIcon} />}
          action={<Button onClick={() => onOpenChange(false)}>Keep shopping</Button>}
        >
          What you add shows up here.
        </EmptyState>
      ) : (
        <div className="tpl-shop-cart">
          <ul>
            {lines.map(({ ware, count }) => (
              <li key={ware.id}>
                <img src={potShot(ware.shape, ware.glaze)} alt="" />
                <div>
                  <strong>{ware.name}</strong>
                  <span>
                    {glazeLabel(ware.glaze)}, ${ware.price} each
                  </span>
                </div>
                <b>${ware.price * count}</b>
                <span className="tpl-shop-many">
                  <NumberField
                    size="sm"
                    aria-label={`How many ${ware.name}, ${glazeLabel(ware.glaze)}`}
                    value={count}
                    onValueChange={(to) => to && onCount(ware.id, to)}
                    min={1}
                    max={ware.stock}
                    disabled={leaving}
                  />
                  <IconButton
                    size="sm"
                    icon={<Icon icon={TrashIcon} />}
                    label={`Remove ${ware.name}, ${glazeLabel(ware.glaze)}`}
                    disabled={leaving}
                    onClick={() => onRemove(ware.id)}
                  />
                  {count === ware.stock ? <span>That's all there is</span> : null}
                </span>
              </li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>{countPieces(pieces)}</dt>
              <dd>${priceOf(cart)}</dd>
            </div>
            <div>
              <dt>Shipping, or free pickup at the studio</dt>
              <dd>${SHIPPING}</dd>
            </div>
            <div>
              <dt>Total</dt>
              <dd>${total}</dd>
            </div>
          </dl>
          <Button variant="primary" size="lg" loading={leaving} onClick={() => setLeaving(true)}>
            Check out
          </Button>
        </div>
      )}
    </Sheet>
  );
}
