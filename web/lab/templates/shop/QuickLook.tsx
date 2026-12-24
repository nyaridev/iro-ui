// One product: its photo, what it is, its glazes, and either how many to add to the cart or, when there are none, an email
// for when it's back.

// ── Dependencies ──────────────────────────
import { type FormEvent, useState } from "react";
import { Button, Dialog, Field, Notice, NumberField, RadioGroup, TextField } from "../../../src";
import { type Cart, leftOf } from "./cart";
import { FIRING, GLAZES, glazeLabel, looksLikeEmail, WARES, type Ware } from "./data";
import { potCutout, potShot } from "./pots";

// ── Types ─────────────────────────────────
interface QuickLookProps {
  /** The piece shown; it stays on screen while the dialog closes. */
  ware: Ware;
  open: boolean;
  cart: Cart;
  /** Whether the shopper asked for a mail about this piece. */
  asked: boolean;
  onClose: () => void;
  onPick: (ware: Ware) => void;
  onAdd: (ware: Ware, count: number) => void;
  onAsk: (ware: Ware) => void;
}

// ── Private helpers ───────────────────────
const stateOf = (ware: Ware, cart: Cart) => {
  if (ware.stock === 0) return ware.firing ? `Back ${FIRING}` : "Sold out";
  const left = leftOf(ware, cart);
  if (left === 0) return "In your cart";
  return left === 1 ? "Last one" : `${left} left`;
};

/** Asks where to write once a piece that's gone is back. */
function AskForMail({ ware, onAsk }: { ware: Ware; onAsk: () => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const send = (event: FormEvent) => {
    event.preventDefault();
    if (looksLikeEmail(email)) onAsk();
    else setError("Enter an address like name@example.com");
  };
  return (
    <form className="tpl-shop-ask" onSubmit={send} noValidate>
      <p>
        {ware.firing
          ? `We're making more. They go into the kiln on ${FIRING}.`
          : "Sold out, and there's no date for the next ones yet."}
      </p>
      <Field label="Email me when it's back" error={error}>
        <TextField
          type="email"
          autoComplete="off"
          placeholder="name@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setError(undefined);
          }}
        />
      </Field>
      <Button type="submit" variant="primary">
        Email me
      </Button>
    </form>
  );
}

// ── Public API ────────────────────────────
/** The quick look. */
export function QuickLook({ ware, open, cart, asked, onClose, onPick, onAdd, onAsk }: QuickLookProps) {
  const [count, setCount] = useState<number | null>(1);
  const left = leftOf(ware, cart);
  const inCart = cart[ware.id] ?? 0;
  const family = GLAZES.flatMap(({ value }) =>
    WARES.filter((each) => each.shape === ware.shape && each.glaze === value),
  );
  // A count typed for one glaze can be more than the next one has.
  const many = Math.min(count ?? 0, left);

  return (
    <Dialog title={ware.name} open={open} onOpenChange={(to) => to || onClose()} size="lg">
      <div className="tpl-shop-look">
        <img
          className="tpl-shop-photo"
          src={potShot(ware.shape, ware.glaze)}
          alt={`${ware.name} in ${glazeLabel(ware.glaze).toLowerCase()}`}
        />
        <div className="tpl-shop-facts">
          <p className="tpl-shop-price">
            <strong>${ware.price}</strong> {ware.size}
          </p>
          <p>{ware.about}</p>
          <Field label="Glaze">
            <RadioGroup
              aria-label="Glaze"
              value={ware.id}
              onValueChange={(id) => onPick(family.find((each) => each.id === id) ?? ware)}
              options={family.map((each) => ({
                value: each.id,
                label: (
                  <span className="tpl-shop-option">
                    <img src={potCutout(each.shape, each.glaze)} alt="" />
                    {glazeLabel(each.glaze)}
                    <span>{stateOf(each, cart)}</span>
                  </span>
                ),
              }))}
            />
          </Field>
          {ware.stock > 0 ? (
            <div className="tpl-shop-add">
              <NumberField
                aria-label="How many"
                value={left === 0 ? 0 : many || null}
                onValueChange={setCount}
                min={left === 0 ? 0 : 1}
                max={left}
                disabled={left === 0}
              />
              <Button
                variant="primary"
                disabled={many === 0}
                onClick={() => {
                  onAdd(ware, many);
                  setCount(1);
                }}
              >
                {left === 0 ? "All in your cart" : `Add to cart, $${ware.price * many}`}
              </Button>
              {inCart > 0 && left > 0 ? <p>{inCart} in your cart already</p> : null}
            </div>
          ) : asked ? (
            <Notice tone="success" title="You're on the list">
              {ware.firing
                ? `We'll write as soon as it's out of the kiln, just after ${FIRING}.`
                : "We'll write when there are new ones."}
            </Notice>
          ) : (
            <AskForMail key={ware.id} ware={ware} onAsk={() => onAsk(ware)} />
          )}
        </div>
      </div>
    </Dialog>
  );
}
