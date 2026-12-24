// Template: paying at Kiln Lane. Contact, shipping or pickup, and payment on one form, with every field checked, beside
// the pieces and a sum that follows the cart, the gift wrap and the way home. The made-up test card pays or is declined,
// and a paid order ends on its parcel, its number and what happens next.

// ── Dependencies ──────────────────────────
import { type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from "react";
import {
  Button,
  Checkbox,
  Collapsible,
  EmptyState,
  Field,
  Icon,
  Notice,
  RadioGroup,
  Segmented,
  Select,
  TextArea,
  TextField,
} from "../../../src";
import { ArrowLeftIcon, BagIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import { type Cart, countOf, linesOf, without } from "../shop/cart";
import { countPieces, glazeLabel, SHIPPING } from "../shop/data";
import { potShot } from "../shop/pots";
import { Done } from "./Done";
import {
  BLANK,
  type Code,
  type FieldName,
  isDeclined,
  money,
  NOTE_LENGTH,
  neededFor,
  type Paying,
  PICKUP_DAYS,
  problemWith,
  STARTED,
  STATES,
  sumOf,
  TEST_CARD,
  tidied,
  type Way,
  WRAP_PRICE,
} from "./data";
import { Summary } from "./Summary";

// ── Constants ─────────────────────────────
/** How long the bank takes to answer. */
const PAYING_MS = 1600;

// ── Private helpers ───────────────────────
function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      {children}
    </section>
  );
}

// ── Public API ────────────────────────────
/** The checkout screen. */
export default function Checkout() {
  const [cart, setCart] = useState<Cart>(STARTED);
  const [answers, setAnswers] = useState(BLANK);
  /** The fields that may show what's wrong: left once, or sent. */
  const [seen, setSeen] = useState<FieldName[]>([]);
  const [way, setWay] = useState<Way>("ship");
  const [day, setDay] = useState(PICKUP_DAYS[0].value);
  const [paying, setPaying] = useState<Paying>("card");
  const [wrapped, setWrapped] = useState(false);
  const [note, setNote] = useState("");
  const [code, setCode] = useState<Code>();
  const [step, setStep] = useState<"form" | "paying" | "done">("form");
  const [declined, setDeclined] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const sum = sumOf(cart, way, wrapped, code);
  const needed = neededFor(way, paying);
  const busy = step === "paying";

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => {
      const refused = paying === "card" && isDeclined(answers);
      setDeclined(refused);
      setStep(refused ? "form" : "done");
    }, PAYING_MS);
    return () => clearTimeout(timer);
  }, [busy, paying, answers]);

  const send = (event: FormEvent) => {
    event.preventDefault();
    if (busy) return;
    setSeen(needed);
    setDeclined(false);
    const first = needed.find((field) => problemWith(field, answers));
    if (first) form.current?.querySelector<HTMLInputElement>(`[data-field="${first}"] input`)?.focus();
    else setStep("paying");
  };
  const answer = (field: FieldName, text: string) => {
    setAnswers({ ...answers, [field]: tidied(field, text) });
    setDeclined(false);
  };
  const leave = (field: FieldName) => {
    // Passing through an empty field isn't a mistake yet.
    if (answers[field] && !seen.includes(field)) setSeen([...seen, field]);
  };
  const problem = (field: FieldName) => (seen.includes(field) ? problemWith(field, answers) : undefined);

  const field = (
    name: FieldName,
    label: string,
    more: { placeholder?: string; type?: string; numeric?: boolean } = {},
  ) => (
    <Field label={label} error={problem(name)} data-field={name}>
      <TextField
        type={more.type}
        inputMode={more.numeric ? "numeric" : undefined}
        placeholder={more.placeholder}
        // A made-up shop: nothing real belongs in here, so browsers aren't asked to fill it.
        autoComplete="off"
        value={answers[name]}
        onChange={(event) => answer(name, event.target.value)}
        onBlur={() => leave(name)}
      />
    </Field>
  );

  if (step === "done")
    return (
      <div className="tpl-checkout">
        <header className="tpl-checkout-top">
          <KilnMark />
          Kiln Lane
        </header>
        <Done
          answers={answers}
          cart={cart}
          way={way}
          paying={paying}
          day={day}
          wrapped={wrapped}
          note={note}
          code={code}
          sum={sum}
          onAgain={() => {
            setStep("form");
            setCart(STARTED);
            setAnswers(BLANK);
            setSeen([]);
            setCode(undefined);
            setWrapped(false);
            setNote("");
          }}
        />
      </div>
    );

  return (
    <div className="tpl-checkout">
      <header className="tpl-checkout-top">
        <KilnMark />
        Kiln Lane
        <a className="tpl-link" href="#cart">
          <Icon icon={ArrowLeftIcon} size={14} />
          Back to the cart
        </a>
      </header>
      {countOf(cart) === 0 ? (
        <EmptyState
          title="There's nothing left to pay for"
          icon={<Icon icon={BagIcon} />}
          action={<Button onClick={() => setCart(STARTED)}>Put the pieces back</Button>}
        >
          You took every piece out of the box.
        </EmptyState>
      ) : (
        <form className="tpl-checkout-body" ref={form} onSubmit={send} noValidate>
          <div className="tpl-checkout-form" inert={busy}>
            <h1>Checkout</h1>

            {/* On a narrow column the order is far under the form, so what's being paid for waits up here too. */}
            <Collapsible
              className="tpl-checkout-glance"
              tone="inset"
              title="Your order"
              summary={`${countPieces(countOf(cart))}, ${money(sum.total)}`}
            >
              <ul className="tpl-checkout-lines">
                {linesOf(cart).map(({ ware, count }) => (
                  <li key={ware.id}>
                    <img src={potShot(ware.shape, ware.glaze)} alt="" />
                    <span>
                      {count} × {ware.name}
                      <small>{glazeLabel(ware.glaze)}</small>
                    </span>
                    {money(ware.price * count)}
                  </li>
                ))}
              </ul>
            </Collapsible>

            <Section title="Contact">
              <div className="tpl-checkout-pair">
                {field("email", "Email", { type: "email", placeholder: "name@example.com" })}
                {field("name", way === "ship" ? "Name on the parcel" : "Who picks it up")}
              </div>
            </Section>

            <Section title="Delivery">
              <RadioGroup
                className="tpl-checkout-ways"
                aria-label="Shipping or pickup"
                value={way}
                onValueChange={(to) => {
                  setWay(to);
                  // Only someone at the studio can pay there.
                  if (to === "ship") setPaying("card");
                }}
                options={[
                  {
                    value: "ship",
                    label: `Ship it, ${money(SHIPPING)}`,
                    description: "At your door between Nov 17 and 19",
                  },
                  {
                    value: "pickup",
                    label: "Pick it up at the studio, free",
                    description: "Ready from Friday, between 10:00 and 20:00",
                  },
                ]}
              />
              {way === "ship" ? (
                <div key="ship" className="tpl-checkout-part tpl-turn">
                  {field("address", "Street and number")}
                  {field("extra", "Apartment or floor (optional)")}
                  <div className="tpl-checkout-place">
                    {field("city", "City")}
                    <Field label="State" error={problem("state")} data-field="state">
                      <Select
                        options={STATES}
                        placeholder="Pick one"
                        value={answers.state || null}
                        onValueChange={(to) => answer("state", to ?? "")}
                      />
                    </Field>
                    {field("zip", "ZIP code", { numeric: true })}
                  </div>
                </div>
              ) : (
                <div key="pickup" className="tpl-checkout-part tpl-turn">
                  <Field label="Which day">
                    <Segmented aria-label="Which day" options={PICKUP_DAYS} value={day} onValueChange={setDay} full />
                  </Field>
                </div>
              )}
              <Checkbox
                checked={wrapped}
                onCheckedChange={setWrapped}
                label={`Wrap it as a gift, ${money(WRAP_PRICE)}`}
                description="Tide blue linen, string and a tag. The prices stay out of the box."
              />
              {wrapped ? (
                <Field
                  label="Write on the tag"
                  action={
                    <span className="tpl-checkout-count">
                      {note.length} of {NOTE_LENGTH}
                    </span>
                  }
                >
                  <TextArea
                    rows={2}
                    resizable={false}
                    maxLength={NOTE_LENGTH}
                    placeholder="Leave it empty for a blank tag"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                  />
                </Field>
              ) : null}
            </Section>

            <Section title="Payment">
              {way === "pickup" ? (
                <Segmented
                  aria-label="When to pay"
                  options={[
                    { value: "card", label: "Card, now" },
                    { value: "studio", label: "At the studio" },
                  ]}
                  value={paying}
                  onValueChange={setPaying}
                  full
                />
              ) : null}
              {paying === "card" ? (
                <div key="card" className="tpl-checkout-part tpl-turn">
                  <Notice
                    title="This shop is a demo"
                    actions={
                      <Button
                        size="sm"
                        onClick={() => {
                          setAnswers({
                            ...answers,
                            holder: answers.holder || answers.name || "Test Card",
                            card: TEST_CARD,
                            expiry: "12/29",
                            cvc: "000",
                          });
                          setDeclined(false);
                        }}
                      >
                        Use the test card
                      </Button>
                    }
                  >
                    It only takes a card that's all zeros. End the number in 2 to see one declined.
                  </Notice>
                  {field("holder", "Name on the card")}
                  <div className="tpl-checkout-card">
                    {field("card", "Card number", { numeric: true, placeholder: TEST_CARD })}
                    {field("expiry", "Expires", { numeric: true, placeholder: "MM/YY" })}
                    {field("cvc", "Security code", { numeric: true, placeholder: "000" })}
                  </div>
                </div>
              ) : (
                <div key="studio" className="tpl-checkout-part tpl-turn">
                  <p>Pay by card or cash when you come for it. We keep it for a week.</p>
                </div>
              )}
            </Section>
          </div>

          <aside className="tpl-checkout-order" aria-label="Your order">
            <div className="tpl-checkout-review">
              <h2>Your order</h2>
              <div className="tpl-checkout-edit" inert={busy}>
                <Summary
                  cart={cart}
                  sum={sum}
                  way={way}
                  code={code}
                  onCode={setCode}
                  onCount={(id, count) => setCart({ ...cart, [id]: count })}
                  onRemove={(id) => setCart(without(cart, id))}
                />
              </div>
              {declined ? (
                <Notice tone="danger" title="The card was declined" role="alert">
                  Nothing was charged. Check the number, or use another card.
                </Notice>
              ) : null}
              <Button type="submit" variant="primary" size="lg" loading={busy}>
                {paying === "card"
                  ? busy
                    ? "Checking the card"
                    : `Pay ${money(sum.total)}`
                  : busy
                    ? "Placing the order"
                    : "Place the order"}
              </Button>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
