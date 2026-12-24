// The shop's products: a card each, with its photo, name and price, a swatch per glaze that changes the photo, and a
// button that adds the glaze shown to the cart. The photo opens the product.

// ── Dependencies ──────────────────────────
import { Badge, Button } from "../../../src";
import { type Glaze, potPhoto } from "../potPhoto";
import { type Cart, leftOf } from "./cart";
import { countProducts, FIRING, glazeLabel, type Product, type Ware } from "./data";
import { potShot, type Shape } from "./pots";

// ── Types ─────────────────────────────────
interface ProductsProps {
  products: Product[];
  /** The glaze picked on a card; without one a card shows the first it has in stock. */
  picked: Partial<Record<Shape, Glaze>>;
  cart: Cart;
  onPick: (ware: Ware) => void;
  onOpen: (ware: Ware) => void;
  onAdd: (ware: Ware) => void;
}

// ── Private helpers ───────────────────────
/** What a card says about stock, when there's something to say. */
function noteOn({ stock, firing }: Ware) {
  if (stock === 0) return firing ? `Back ${FIRING}` : "Sold out";
  return stock === 1 ? "Last one" : null;
}

/** The glaze a card shows. */
const shownOf = ({ shape, wares }: Product, picked: ProductsProps["picked"]) =>
  wares.find(({ glaze }) => glaze === picked[shape]) ?? wares.find(({ stock }) => stock > 0) ?? wares[0];

// ── Public API ────────────────────────────
/** The product grid. */
export function Products({ products, picked, cart, onPick, onOpen, onAdd }: ProductsProps) {
  return (
    <ul className="tpl-shop-grid tpl-turn" aria-label={countProducts(products.length)}>
      {products.map((product, index) => {
        const ware = shownOf(product, picked);
        const note = noteOn(ware);
        return (
          <li key={product.shape} className="tpl-shop-card">
            <button
              type="button"
              className="tpl-shop-cover"
              aria-label={`${ware.name} in ${glazeLabel(ware.glaze).toLowerCase()}`}
              data-lab-state={index === 0 ? "click" : undefined}
              onClick={() => onOpen(ware)}
            >
              {product.wares.map(({ id, shape, glaze }) => (
                <img key={id} src={potShot(shape, glaze)} alt="" data-shown={id === ware.id || undefined} />
              ))}
            </button>
            {note ? <Badge className="tpl-shop-note">{note}</Badge> : null}
            <div className="tpl-shop-name">
              <h2>{ware.name}</h2>
              <span>${ware.price}</span>
            </div>
            <div className="tpl-shop-row">
              <div className="tpl-shop-swatches">
                {product.wares.map((each) => (
                  <button
                    key={each.id}
                    type="button"
                    aria-pressed={each.id === ware.id}
                    aria-label={`${ware.name} in ${glazeLabel(each.glaze).toLowerCase()}${each.stock ? "" : ", none in stock"}`}
                    data-out={each.stock === 0 || undefined}
                    onClick={() => onPick(each)}
                  >
                    <img src={potPhoto("above", each.glaze)} alt="" />
                  </button>
                ))}
              </div>
              {ware.stock === 0 ? (
                <Button size="sm" aria-label={`Email me when the ${ware.name} is back`} onClick={() => onOpen(ware)}>
                  Email me
                </Button>
              ) : (
                <Button
                  size="sm"
                  disabled={leftOf(ware, cart) === 0}
                  aria-label={`Add the ${ware.name} in ${glazeLabel(ware.glaze).toLowerCase()} to the cart`}
                  onClick={() => onAdd(ware)}
                >
                  {leftOf(ware, cart) === 0 ? "In your cart" : "Add"}
                </Button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
