// The order beside the form: its pieces with how many of each, a discount code, and the sum, which changes with all of it.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import { Button, Chip, Field, Icon, IconButton, NumberField, TextField } from "../../../src";
import { TrashIcon } from "../../../src/icons";
import { type Cart, countOf, linesOf } from "../shop/cart";
import { countPieces, glazeLabel } from "../shop/data";
import { potShot } from "../shop/pots";
import { type Code, money, readCode, type sumOf, type Way } from "./data";

// ── Types ─────────────────────────────────
interface SumProps {
  cart: Cart;
  sum: ReturnType<typeof sumOf>;
  way: Way;
  code: Code | undefined;
}

interface SummaryProps extends SumProps {
  onCount: (id: string, count: number) => void;
  onRemove: (id: string) => void;
  onCode: (code: Code | undefined) => void;
}

// ── Private helpers ───────────────────────
/** A button until someone has a code to give. */
function CodeField({ onCode }: { onCode: (code: Code) => void }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string>();
  const apply = () => {
    const read = readCode(text);
    if (typeof read === "string") setError(read);
    else onCode(read);
  };
  if (!open)
    return (
      <Button size="sm" variant="ghost" className="tpl-checkout-add" onClick={() => setOpen(true)}>
        Add a discount code
      </Button>
    );
  return (
    <Field label="Discount code" hint="10% off a first order with FIRSTPOT" error={error}>
      <div className="tpl-checkout-code">
        <TextField
          autoFocus
          autoComplete="off"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setError(undefined);
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            // Enter means this field here, not the whole form.
            event.preventDefault();
            apply();
          }}
        />
        <Button onClick={apply}>Apply</Button>
      </div>
    </Field>
  );
}

// ── Public API ────────────────────────────
/** What the order comes to, line by line. */
export function Sum({ cart, sum, way, code }: SumProps) {
  return (
    <dl className="tpl-checkout-sum">
      <div>
        <dt>{countPieces(countOf(cart))}</dt>
        <dd>{money(sum.pieces)}</dd>
      </div>
      {code ? (
        <div>
          <dt>
            {code.code}, {code.off}% off
          </dt>
          <dd>−{money(sum.discount)}</dd>
        </div>
      ) : null}
      {sum.wrap ? (
        <div>
          <dt>Gift wrap</dt>
          <dd>{money(sum.wrap)}</dd>
        </div>
      ) : null}
      <div>
        <dt>{way === "ship" ? "Shipping" : "Pickup"}</dt>
        <dd>{sum.shipping ? money(sum.shipping) : "Free"}</dd>
      </div>
      <div>
        <dt>Total</dt>
        <dd>{money(sum.total)}</dd>
      </div>
    </dl>
  );
}

/** The order's pieces, code and sum. */
export function Summary({ onCount, onRemove, onCode, ...rest }: SummaryProps) {
  const { cart, code } = rest;
  return (
    <>
      <ul className="tpl-checkout-lines">
        {linesOf(cart).map(({ ware, count }) => {
          const named = `${ware.name}, ${glazeLabel(ware.glaze).toLowerCase()}`;
          return (
            <li key={ware.id}>
              <img src={potShot(ware.shape, ware.glaze)} alt="" />
              <span>
                {ware.name}
                <small>
                  {glazeLabel(ware.glaze)}, {money(ware.price)}
                </small>
              </span>
              <NumberField
                size="sm"
                aria-label={`How many ${named}`}
                value={count}
                onValueChange={(to) => to && onCount(ware.id, to)}
                min={1}
                max={ware.stock}
              />
              <IconButton
                size="sm"
                icon={<Icon icon={TrashIcon} />}
                label={`Remove ${named}`}
                onClick={() => onRemove(ware.id)}
              />
            </li>
          );
        })}
      </ul>
      {code ? (
        <div>
          <Chip onRemove={() => onCode(undefined)} removeLabel={`Remove ${code.code}`}>
            {code.code}, {code.off}% off
          </Chip>
        </div>
      ) : (
        <CodeField onCode={onCode} />
      )}
      <Sum {...rest} />
    </>
  );
}
