// Template: Kiln Lane's shop. Every product once, in a grid, with the glazes it comes in; found by kind, by a search in the
// header that stays in view, and by glaze, price and stock behind Filters. A card adds to the cart by itself; its photo
// opens the product, and the cart is edited in a sheet.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import {
  Button,
  Chip,
  EmptyState,
  Field,
  Icon,
  Popover,
  Select,
  Slider,
  Switch,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import { BagIcon, SearchIcon, SlidersIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import { type Glaze, potPhoto } from "../potPhoto";
import { CartSheet } from "./CartSheet";
import { type Cart, countOf, without } from "./cart";
import {
  countPieces,
  GLAZES,
  glazeLabel,
  KINDS,
  type Kind,
  productsOf,
  SHIPPING,
  SORTS,
  type Sort,
  WARES,
  type Ware,
} from "./data";
import { Products } from "./Products";
import type { Shape } from "./pots";
import { QuickLook } from "./QuickLook";

// ── Constants ─────────────────────────────
const PRICES = WARES.map(({ price }) => price);
const LOWEST = Math.min(...PRICES);
const HIGHEST = Math.max(...PRICES);

const ORDER: Record<Exclude<Sort, "featured">, (a: Ware, b: Ware) => number> = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

/** What's in the cart when the screen opens. */
const STARTED: Cart = { "bowl oat": 1 };

// ── Public API ────────────────────────────
/** The shop screen. */
export default function Shop() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [glazes, setGlazes] = useState<Glaze[]>([]);
  const [most, setMost] = useState(HIGHEST);
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>("featured");
  const [picked, setPicked] = useState<Partial<Record<Shape, Glaze>>>({});
  const [cart, setCart] = useState<Cart>(STARTED);
  const [cartOpen, setCartOpen] = useState(false);
  const [shown, setShown] = useState(WARES[0]);
  const [lookOpen, setLookOpen] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);

  const words = query.trim().toLowerCase().split(/\s+/);
  /** What passes everything but the kind, so the kinds can say how many products each would show. */
  const passing = WARES.filter(
    (ware) =>
      words.every((word) => `${ware.name} ${glazeLabel(ware.glaze)}`.toLowerCase().includes(word)) &&
      (glazes.length === 0 || glazes.includes(ware.glaze)) &&
      ware.price <= most &&
      (!inStock || ware.stock > 0),
  );
  const found = passing.filter((ware) => kind === "all" || ware.kind === kind);
  const products = productsOf(sort === "featured" ? found : [...found].sort(ORDER[sort]));
  const narrowed = Number(glazes.length > 0) + Number(most < HIGHEST) + Number(inStock);

  const clearFilters = () => {
    setGlazes([]);
    setMost(HIGHEST);
    setInStock(false);
  };
  const add = (ware: Ware, count = 1) => {
    setCart({ ...cart, [ware.id]: (cart[ware.id] ?? 0) + count });
    toast({
      title: `${ware.name} added`,
      description: `${countPieces(count)}, ${glazeLabel(ware.glaze).toLowerCase()}`,
      tone: "success",
      action: { label: "Open cart", onClick: () => setCartOpen(true) },
    });
  };

  return (
    <div className="tpl-shop">
      <header className="tpl-shop-top">
        <span className="tpl-shop-brand">
          <KilnMark />
          Kiln Lane
        </span>
        <TextField
          start={<Icon icon={SearchIcon} size={16} />}
          aria-label="Search the shop"
          placeholder="Search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onClear={() => setQuery("")}
        />
        <Button icon={<Icon icon={BagIcon} />} data-lab-state="click" onClick={() => setCartOpen(true)}>
          Cart ({countOf(cart)})
        </Button>
      </header>

      <div className="tpl-shop-main">
        <div className="tpl-shop-head">
          <div>
            <h1>Shop</h1>
            <p>Stoneware for the table, thrown and glazed by hand in Hudson</p>
          </div>
          <Popover
            title="Filters"
            align="end"
            trigger={
              <Button icon={<Icon icon={SlidersIcon} />} data-lab-state="click">
                {narrowed ? `Filters (${narrowed})` : "Filters"}
              </Button>
            }
          >
            <div className="tpl-shop-filters">
              <Field label="Glaze">
                <div className="tpl-shop-chips">
                  {GLAZES.map(({ value, label }) => (
                    <Chip
                      key={value}
                      icon={<img src={potPhoto("above", value)} alt="" />}
                      selected={glazes.includes(value)}
                      onClick={() =>
                        setGlazes(glazes.includes(value) ? glazes.filter((each) => each !== value) : [...glazes, value])
                      }
                    >
                      {label}
                    </Chip>
                  ))}
                </div>
              </Field>
              <Slider
                label="Price up to"
                value={most}
                onValueChange={setMost}
                min={LOWEST}
                max={HIGHEST}
                step={2}
                resetValue={HIGHEST}
                format={(value) => `$${value}`}
              />
              <Switch label="In stock only" checked={inStock} onCheckedChange={setInStock} />
              <Button size="sm" disabled={narrowed === 0} onClick={clearFilters}>
                Clear filters
              </Button>
            </div>
          </Popover>
          <Select
            className="tpl-shop-sort"
            aria-label="Sort by"
            options={SORTS}
            value={sort}
            onValueChange={(to) => setSort(to ?? "featured")}
          />
        </div>

        <div className="tpl-shop-chips tpl-shop-kinds">
          {KINDS.map(({ value, label }) => (
            <Chip
              key={value}
              selected={value === kind}
              count={productsOf(passing.filter((ware) => value === "all" || ware.kind === value)).length}
              onClick={() => setKind(value)}
            >
              {label}
            </Chip>
          ))}
        </div>

        {products.length > 0 ? (
          <Products
            key={kind}
            products={products}
            picked={picked}
            cart={cart}
            onPick={({ shape, glaze }) => setPicked({ ...picked, [shape]: glaze })}
            onOpen={(ware) => {
              setShown(ware);
              setLookOpen(true);
            }}
            onAdd={add}
          />
        ) : (
          <EmptyState
            title="No products match"
            icon={<Icon icon={SearchIcon} />}
            action={
              <Button
                onClick={() => {
                  clearFilters();
                  setKind("all");
                  setQuery("");
                }}
              >
                Show all products
              </Button>
            }
          />
        )}
        <ul className="tpl-shop-foot">
          <li>${SHIPPING} shipping in the US</li>
          <li>Free pickup at the studio</li>
          <li>Returns within 30 days</li>
        </ul>
      </div>

      <QuickLook
        ware={shown}
        open={lookOpen}
        cart={cart}
        asked={asked.includes(shown.id)}
        onClose={() => setLookOpen(false)}
        onPick={(ware) => {
          setShown(ware);
          setPicked({ ...picked, [ware.shape]: ware.glaze });
        }}
        onAsk={(ware) => setAsked([...asked, ware.id])}
        onAdd={(ware, count) => {
          setLookOpen(false);
          add(ware, count);
        }}
      />
      <CartSheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        cart={cart}
        onCount={(id, count) => setCart({ ...cart, [id]: count })}
        onRemove={(id) => {
          const before = cart;
          setCart(without(cart, id));
          toast({ title: "Removed from the cart", action: { label: "Undo", onClick: () => setCart(before) } });
        }}
      />
      <Toaster />
    </div>
  );
}
