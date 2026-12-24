// Template: one item in Kiln Lane's shop. The mug's photos beside its glaze, size and quantity (both change the photos
// or the price, and one glaze is sold out, with an email for its next firing), a cart in the header that stays in view,
// then the details, the reviews (a bar filters them by stars) and what goes with it. On a phone the price and the button
// come back at the foot of the screen once they're scrolled away.

// ── Dependencies ──────────────────────────
import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  Button,
  Field,
  Icon,
  IconButton,
  ImageCarousel,
  NumberField,
  Popover,
  RadioGroup,
  SectionTitle,
  Segmented,
  StarRating,
  Toaster,
  toast,
} from "../../../src";
import { BagIcon, CloseIcon } from "../../../src/icons";
import { glideTo } from "../glide";
import { KilnMark } from "../KilnLane";
import { type Glaze, type Piece, potPhoto } from "../potPhoto";

// ── Constants ─────────────────────────────
const VIEWS: Piece[] = ["mug", "above", "three"];

const GLAZES: { value: Glaze; label: string; description: string; soldOut?: boolean }[] = [
  { value: "tide", label: "Tide", description: "Blue green, pooling dark at the line" },
  { value: "oat", label: "Oat", description: "Warm white with iron specks" },
  { value: "iron", label: "Iron", description: "Next firing on Nov 20", soldOut: true },
];

const SIZES = [
  { value: "small", label: "8 oz", price: 34 },
  { value: "large", label: "12 oz", price: 38 },
] as const;

type Size = (typeof SIZES)[number]["value"];

const DETAILS = [
  {
    value: "made",
    title: "How it's made",
    content:
      "Thrown on the wheel in stoneware, trimmed the next day and fired twice. Every glaze line lands differently.",
  },
  { value: "care", title: "Care", content: "Dishwasher and microwave safe. The bare foot darkens a little with use." },
  {
    value: "post",
    title: "Shipping and returns",
    content: "Leaves the studio within three days, packed in paper. Send it back within 30 days if it isn't right.",
  },
];

const REVIEWS = [
  {
    name: "Hanna W.",
    stars: 5,
    when: "Nov 2",
    text: "Sits in the hand like it was measured for it. The thumb rest is the thing.",
  },
  {
    name: "Marcus D.",
    stars: 4,
    when: "Oct 25",
    text: "Lovely glaze, a bit smaller than I pictured. Go for the 12 oz.",
  },
  { name: "Priya S.", stars: 5, when: "Oct 19", text: "Bought one, then three more. No two have the same line." },
  { name: "Owen T.", stars: 3, when: "Oct 6", text: "Nice mug but the foot scratched my table until I sanded it." },
  { name: "Elif K.", stars: 5, when: "Sep 30", text: "Keeps coffee warm for longer than my old one." },
];

const AVERAGE = REVIEWS.reduce((sum, { stars }) => sum + stars, 0) / REVIEWS.length;

const PAIRS: { piece: Piece; name: string; price: number }[] = [
  { piece: "bowl", name: "Breakfast bowl", price: 42 },
  { piece: "plate", name: "Side plate", price: 30 },
  { piece: "vase", name: "Bud vase", price: 46 },
];

// ── Types ─────────────────────────────────
interface CartLine {
  key: string;
  name: string;
  detail: string;
  photo: string;
  price: number;
  count: number;
}

// ── Public API ────────────────────────────
/** The product page. */
export default function ProductPage() {
  const [glaze, setGlaze] = useState<Glaze>("tide");
  const [size, setSize] = useState<Size>("large");
  const [count, setCount] = useState<number | null>(1);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [stars, setStars] = useState<number | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  /** Whether the sold out glaze's email was asked for. */
  const [asked, setAsked] = useState(false);
  const said = useRef<HTMLElement>(null);
  const buy = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  const picked = GLAZES.find(({ value }) => value === glaze) ?? GLAZES[0];
  const { label: sizeLabel, price } = SIZES.find(({ value }) => value === size) ?? SIZES[0];
  const inCart = cart.reduce((sum, line) => sum + line.count, 0);
  const reviews = REVIEWS.filter((review) => stars === null || review.stars === stars);

  const add = (line: CartLine) => {
    const there = cart.find(({ key }) => key === line.key);
    setCart(
      there
        ? cart.map((each) => (each === there ? { ...each, count: each.count + line.count } : each))
        : [...cart, line],
    );
    toast({ title: `${line.name} added`, description: line.detail, tone: "success" });
  };

  useEffect(() => {
    if (!buy.current) return;
    const observer = new IntersectionObserver(([{ isIntersecting }]) => setAway(!isIntersecting));
    observer.observe(buy.current);
    return () => observer.disconnect();
  }, []);

  const total = cart.reduce((sum, line) => sum + line.count * line.price, 0);
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => {
      setLeaving(false);
      setCartOpen(false);
      toast({ title: "On to payment", description: `$${total} for what's in your cart`, tone: "success" });
    }, 900);
    return () => clearTimeout(timer);
  }, [leaving, total]);

  const addMug = () =>
    add({
      key: `mug ${glaze} ${size}`,
      name: "Tide line mug",
      detail: `${picked.label}, ${sizeLabel}`,
      photo: potPhoto("mug", glaze),
      price,
      count: count ?? 1,
    });
  const addButton = picked.soldOut ? (
    <Button
      variant="primary"
      size="lg"
      disabled={asked}
      onClick={() => {
        setAsked(true);
        toast({ title: "You'll get an email on Nov 20", description: "When iron is out of the kiln", tone: "success" });
      }}
    >
      {asked ? "We'll email you on Nov 20" : "Email me on Nov 20"}
    </Button>
  ) : (
    <Button variant="primary" size="lg" disabled={!count} onClick={addMug}>
      Add to cart, ${price * (count ?? 0)}
    </Button>
  );

  return (
    <div className="tpl-product">
      <header className="tpl-product-top">
        <span className="tpl-product-brand">
          <KilnMark />
          Kiln Lane
        </span>
        <Popover
          title="Your cart"
          align="end"
          open={cartOpen}
          onOpenChange={setCartOpen}
          trigger={
            <Button size="sm" variant="ghost" icon={<Icon icon={BagIcon} />} data-lab-state="click">
              Cart ({inCart})
            </Button>
          }
        >
          {cart.length ? (
            <div className="tpl-product-cart">
              <ul>
                {cart.map((line) => (
                  <li key={line.key}>
                    <img src={line.photo} alt="" />
                    <div>
                      <strong>{line.name}</strong>
                      <span>
                        {line.detail}, ${line.price} each
                      </span>
                    </div>
                    <NumberField
                      size="sm"
                      aria-label={`How many ${line.name}, ${line.detail}`}
                      value={line.count}
                      onValueChange={(to) =>
                        to && setCart(cart.map((each) => (each === line ? { ...each, count: to } : each)))
                      }
                      min={1}
                      max={12}
                      disabled={leaving}
                    />
                    <IconButton
                      size="sm"
                      icon={<Icon icon={CloseIcon} />}
                      label={`Remove ${line.name}, ${line.detail}`}
                      onClick={() => setCart(cart.filter(({ key }) => key !== line.key))}
                    />
                  </li>
                ))}
              </ul>
              <p>
                Total <strong>${total}</strong>
              </p>
              <Button variant="primary" loading={leaving} onClick={() => setLeaving(true)}>
                Check out
              </Button>
            </div>
          ) : (
            <p className="tpl-product-quiet">Nothing in it yet</p>
          )}
        </Popover>
      </header>

      <div className="tpl-product-body">
        <div key={glaze} className="tpl-product-photos tpl-turn">
          <ImageCarousel
            label={`Tide line mug in ${picked.label}`}
            ratio={480 / 380}
            images={VIEWS.map((view) => ({ thumb: potPhoto(view, glaze), full: potPhoto(view, glaze) }))}
          />
        </div>

        <section className="tpl-product-buy" aria-label="Buy">
          <div>
            <h1>Tide line mug</h1>
            <div className="tpl-product-rating">
              <StarRating value={Math.round(AVERAGE)} readOnly size="sm" label="Average rating" />
              <button type="button" onClick={() => glideTo(said.current)}>
                {AVERAGE.toFixed(1)} from {REVIEWS.length} reviews
              </button>
            </div>
          </div>
          <strong className="tpl-product-price">${price}</strong>
          <p>Stoneware, dipped by hand. The glaze stops where the tide would, and the clay below stays bare.</p>

          <Field label="Glaze">
            <RadioGroup
              aria-label="Glaze"
              value={glaze}
              onValueChange={setGlaze}
              options={GLAZES.map(({ value, label, description, soldOut }) => ({
                value,
                label: (
                  <span className="tpl-product-glaze">
                    <img src={potPhoto("above", value)} alt="" />
                    {label}
                    {soldOut ? " (sold out)" : ""}
                  </span>
                ),
                description,
              }))}
            />
          </Field>
          <Field label="Size">
            <Segmented aria-label="Size" options={[...SIZES]} value={size} onValueChange={setSize} full />
          </Field>
          <div ref={buy} className="tpl-product-add">
            {picked.soldOut ? null : (
              <NumberField aria-label="How many" size="lg" value={count} onValueChange={setCount} min={1} max={12} />
            )}
            {addButton}
          </div>
          <Accordion items={DETAILS} defaultValue={["made"]} />
        </section>

        <section ref={said} className="tpl-product-reviews">
          <SectionTitle
            level={2}
            actions={
              stars === null ? undefined : (
                <Button size="sm" variant="ghost" onClick={() => setStars(null)}>
                  Show all
                </Button>
              )
            }
          >
            Reviews
          </SectionTitle>
          <div className="tpl-product-spread">
            {[5, 4, 3, 2, 1].map((each) => {
              const many = REVIEWS.filter((review) => review.stars === each).length;
              return (
                <button
                  key={each}
                  type="button"
                  aria-pressed={stars === each}
                  disabled={many === 0}
                  onClick={() => setStars(stars === each ? null : each)}
                >
                  {each} {each === 1 ? "star" : "stars"}
                  <i>
                    <b style={{ width: `${(many / REVIEWS.length) * 100}%` }} />
                  </i>
                  <span>{many}</span>
                </button>
              );
            })}
          </div>
          <ul className="tpl-product-said">
            {reviews.map(({ name, stars: given, when, text }) => (
              <li key={name}>
                <p>{text}</p>
                <span>
                  <StarRating value={given} readOnly size="sm" label={`${name}'s rating`} />
                  {name}, {when}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="tpl-product-pairs">
          <SectionTitle level={2}>Goes with it</SectionTitle>
          <ul>
            {PAIRS.map(({ piece, name, price: cost }) => (
              <li key={piece}>
                <img src={potPhoto(piece, glaze)} alt={`${name} in ${picked.label}`} />
                <div>
                  <strong>{name}</strong>
                  <span>${cost}</span>
                </div>
                <Button
                  size="sm"
                  disabled={picked.soldOut}
                  aria-label={`Add the ${name.toLowerCase()}`}
                  onClick={() =>
                    add({
                      key: `${piece} ${glaze}`,
                      name,
                      detail: picked.label,
                      photo: potPhoto(piece, glaze),
                      price: cost,
                      count: 1,
                    })
                  }
                >
                  Add
                </Button>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="tpl-product-foot" data-away={away || undefined} inert={!away}>
        <span>
          Tide line mug
          <small>
            {picked.label}, {sizeLabel}
          </small>
        </span>
        {addButton}
      </div>
      <Toaster />
    </div>
  );
}
