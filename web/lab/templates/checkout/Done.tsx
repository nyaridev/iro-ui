// After paying: the parcel, taped and labelled with the order's number, what happens next and when, and the receipt.

// ── Dependencies ──────────────────────────
import { useEffect, useRef } from "react";
import { Button, CopyButton, Timeline } from "../../../src";
import { type Cart, countOf, linesOf } from "../shop/cart";
import { glazeLabel } from "../shop/data";
import { type Answers, type Code, money, ORDER_ID, type Paying, type sumOf, type Way } from "./data";
import { Parcel } from "./Parcel";
import { Sum } from "./Summary";

// ── Types ─────────────────────────────────
interface DoneProps {
  answers: Answers;
  cart: Cart;
  way: Way;
  paying: Paying;
  day: string;
  wrapped: boolean;
  /** What the gift tag says. */
  note: string;
  code: Code | undefined;
  sum: ReturnType<typeof sumOf>;
  onAgain: () => void;
}

// ── Public API ────────────────────────────
/** The confirmation. */
export function Done({ answers, cart, way, paying, day, wrapped, note, code, sum, onAgain }: DoneProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  // The form that had the keyboard is gone, so the news takes it.
  useEffect(() => heading.current?.focus(), []);
  const paid = paying === "card";
  const steps =
    way === "ship"
      ? [
          { id: "pack", title: "Packed at the studio", time: "By Fri, Nov 13" },
          { id: "send", title: "Handed to the carrier", time: "Sat, Nov 14" },
          {
            id: "there",
            title: `At your door in ${answers.city}`,
            time: "Nov 17 to 19",
            description: [answers.address, answers.extra].filter(Boolean).join(", "),
          },
        ]
      : [
          { id: "pack", title: "Packed at the studio", time: "Thu, Nov 12" },
          {
            id: "there",
            title: `Yours to pick up, ${answers.name}`,
            time: day,
            description: `Between 10:00 and 20:00. Bring the number ${ORDER_ID}.`,
          },
        ];

  return (
    <div className="tpl-checkout-done tpl-turn">
      <Parcel
        cart={cart}
        way={way}
        wrapped={wrapped}
        order={ORDER_ID}
        label={way === "ship" ? "Your parcel, taped shut and labelled" : "Your crate at the studio, with its label"}
      />
      <div className="tpl-checkout-news">
        <h1 ref={heading} tabIndex={-1}>
          {paid ? `Order ${ORDER_ID} is paid` : `Order ${ORDER_ID} is set aside`}
          <CopyButton text={ORDER_ID} label="Copy the order number" size="sm" />
        </h1>
        <p>
          {paid ? "The receipt is" : `Pay ${money(sum.total)} when you pick it up. The details are`} on the way to{" "}
          {answers.email}.
        </p>
        <Timeline
          items={[{ id: "in", title: paid ? "Paid" : "Ordered", time: "Today", tone: "success" as const }, ...steps]}
        />
        <Button onClick={onAgain}>Start another order</Button>
      </div>
      <section className="tpl-checkout-receipt" aria-label="Receipt">
        <h2>What's in it</h2>
        <ul>
          {linesOf(cart).map(({ ware, count }) => (
            <li key={ware.id}>
              <span>
                {count} × {ware.name}, {glazeLabel(ware.glaze).toLowerCase()}
              </span>
              {money(ware.price * count)}
            </li>
          ))}
        </ul>
        <Sum cart={cart} sum={sum} way={way} code={code} />
        {wrapped ? <p>{note.trim() ? `The tag says: ${note.trim()}` : "The tag is blank."}</p> : null}
        <p className="tpl-checkout-count">
          {countOf(cart) === 1 ? "It's" : "They're"} yours to send back within 30 days.
        </p>
      </section>
    </div>
  );
}
