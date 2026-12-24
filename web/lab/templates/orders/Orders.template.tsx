// Template: Kiln Lane's shop orders. The orders by status with a search, sorting, picking several to move on at once, and
// pages; a row opens its order in a sheet. The packing list, drawn from the orders still to pack, is in another: what to
// take from the shelf, to tick off on the way.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  Chip,
  DataTable,
  type DataTableColumn,
  EmptyState,
  Icon,
  Pagination,
  Sheet,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import { DownloadIcon, ListChecksIcon, PrinterIcon, SearchIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import {
  ORDERS,
  type Order,
  type OrderItem,
  type OrderStatus,
  pieces,
  STATUSES,
  shortDate,
  total,
} from "../kilnOrders";
import { potPhoto } from "../potPhoto";
import { NEXT, OrderSheet } from "./OrderSheet";

// ── Constants ─────────────────────────────
const PAGE = 8;
const FILTERS: { value: OrderStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  ...Object.entries(STATUSES).map(([value, { label }]) => ({ value: value as OrderStatus, label })),
];

// ── Private helpers ───────────────────────
/** Every piece the orders still to pack need, the same piece in the same glaze added up. */
function toPack(orders: Order[]): OrderItem[] {
  const shelf = new Map<string, OrderItem>();
  for (const item of orders.filter(({ status }) => status === "new" || status === "packing").flatMap((o) => o.items)) {
    const key = `${item.name} ${item.glaze}`;
    shelf.set(key, { ...item, count: item.count + (shelf.get(key)?.count ?? 0) });
  }
  return [...shelf.values()].sort((a, b) => b.count - a.count);
}

const countOf = (items: OrderItem[]) => {
  const count = items.reduce((sum, item) => sum + item.count, 0);
  return `${count} ${count === 1 ? "piece" : "pieces"}`;
};

// ── Public API ────────────────────────────
/** The orders screen. */
export default function Orders() {
  const [orders, setOrders] = useState(ORDERS);
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [picked, setPicked] = useState<string[]>([]);
  const [shownId, setShownId] = useState(ORDERS[0].id);
  const [open, setOpen] = useState(false);
  /** What's off the shelf already. */
  const [taken, setTaken] = useState<string[]>([]);

  const shelf = toPack(orders);
  const waiting = orders.filter((each) => each.status === "new" || each.status === "packing").length;
  const needle = query.trim().toLowerCase();
  const found = orders.filter(
    (each) =>
      (status === "all" || each.status === status) &&
      [each.id, each.customer, ...each.items.map(({ name }) => name)].some((text) =>
        text.toLowerCase().includes(needle),
      ),
  );
  const last = Math.max(1, Math.ceil(found.length / PAGE));
  const at = Math.min(page, last);
  const chosen = orders.filter(({ id }) => picked.includes(id));
  /** The step the picked orders can take together; none when they differ. */
  const together =
    chosen.length > 0 && chosen.every((o) => o.status === chosen[0].status) ? NEXT[chosen[0].status] : null;

  const move = (ids: string[], to: OrderStatus) => {
    const before = orders;
    setOrders(orders.map((each) => (ids.includes(each.id) ? { ...each, status: to } : each)));
    setPicked([]);
    toast({
      title:
        ids.length === 1 ? `Order ${ids[0]}: ${STATUSES[to].label}` : `${ids.length} orders: ${STATUSES[to].label}`,
      tone: "success",
      action: { label: "Undo", onClick: () => setOrders(before) },
    });
  };
  const print = (count: number) =>
    toast({ title: count === 1 ? "Label sent to the printer" : `${count} labels sent to the printer` });

  const columns: DataTableColumn<Order>[] = [
    {
      id: "order",
      header: "Order",
      sortValue: ({ id }) => id,
      cell: ({ id, customer, placed, ...rest }) => (
        <>
          <button
            type="button"
            className="tpl-orders-open"
            aria-label={`Open order ${id}`}
            data-lab-state={id === ORDERS[0].id ? "click" : undefined}
            onClick={() => {
              setShownId(id);
              setOpen(true);
            }}
          >
            {id} <span className="tpl-orders-narrow">{customer}</span>
          </button>
          <small className="tpl-orders-narrow">
            {countOf(rest.items)}, {shortDate(placed)}
          </small>
        </>
      ),
    },
    { id: "customer", header: "Customer", cell: (each) => each.customer, sortValue: (each) => each.customer },
    {
      id: "pieces",
      header: "Pieces",
      cell: (each) => (
        <span className="tpl-orders-pots">
          {each.items.map(({ piece, glaze, name }) => (
            <img key={`${name} ${glaze}`} src={potPhoto(piece, glaze)} alt={`${name}, ${glaze}`} />
          ))}
          {pieces(each)}
        </span>
      ),
      sortValue: pieces,
    },
    { id: "placed", header: "Placed", cell: (each) => shortDate(each.placed), sortValue: (each) => each.placed },
    {
      id: "status",
      header: "Status",
      cell: (each) => (
        <>
          <Badge tone={STATUSES[each.status].tone}>{STATUSES[each.status].label}</Badge>
          <small className="tpl-orders-narrow">${total(each)}</small>
        </>
      ),
    },
    { id: "total", header: "Total", align: "end", cell: (each) => `$${total(each)}`, sortValue: total },
  ];

  return (
    <div className="tpl-orders">
      <header className="tpl-orders-top">
        <span className="tpl-orders-brand">
          <KilnMark />
          Kiln Lane
        </span>
        <Button
          icon={<Icon icon={DownloadIcon} />}
          onClick={() => toast({ title: "Orders exported", description: "orders-2026-11.csv" })}
        >
          Export
        </Button>
      </header>
      <div className="tpl-orders-main">
        <div className="tpl-orders-head">
          <h1>Orders</h1>
          <p>{waiting === 0 ? "Everything is packed" : `${waiting} to pack, ${countOf(shelf)} from the shelf`}</p>
          {shelf.length > 0 ? (
            <Sheet
              title="Packing list"
              trigger={
                <Button size="sm" icon={<Icon icon={ListChecksIcon} />} data-lab-state="click">
                  Packing list
                </Button>
              }
            >
              <ul className="tpl-orders-shelf">
                {shelf.map(({ name, glaze, piece, count }) => {
                  const key = `${name} ${glaze}`;
                  return (
                    <li key={key}>
                      <Checkbox
                        checked={taken.includes(key)}
                        onCheckedChange={(on) => setTaken(on ? [...taken, key] : taken.filter((each) => each !== key))}
                        label={
                          <span className="tpl-orders-piece">
                            <img src={potPhoto(piece, glaze)} alt="" />
                            <span>
                              <strong>
                                {count} × {name}
                              </strong>
                              {glaze[0].toUpperCase() + glaze.slice(1)} glaze
                            </span>
                          </span>
                        }
                      />
                    </li>
                  );
                })}
              </ul>
            </Sheet>
          ) : null}
        </div>

        <section className="tpl-orders-list" aria-label="All orders">
          <div className="tpl-orders-tools">
            {chosen.length > 0 ? (
              <div className="tpl-orders-picked">
                <strong>{chosen.length} picked</strong>
                {together ? (
                  <Button variant="primary" onClick={() => move(picked, together.to)}>
                    {together.label}
                  </Button>
                ) : null}
                <Button icon={<Icon icon={PrinterIcon} />} onClick={() => print(chosen.length)}>
                  Print labels
                </Button>
                <Button variant="ghost" onClick={() => setPicked([])}>
                  Clear
                </Button>
              </div>
            ) : (
              <div className="tpl-orders-chips">
                {FILTERS.map(({ value, label }) => (
                  <Chip
                    key={value}
                    selected={value === status}
                    count={value === "all" ? orders.length : orders.filter((each) => each.status === value).length}
                    onClick={() => {
                      setStatus(value);
                      setPage(1);
                    }}
                  >
                    {label}
                  </Chip>
                ))}
              </div>
            )}
            <TextField
              start={<Icon icon={SearchIcon} size={16} />}
              aria-label="Search orders"
              placeholder="Name, number or piece"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              onClear={() => setQuery("")}
            />
          </div>
          <DataTable
            key={`${status} ${at}`}
            className="tpl-turn"
            label="Orders"
            columns={columns}
            rows={found.slice((at - 1) * PAGE, at * PAGE)}
            rowKey={({ id }) => id}
            rowLabel={({ id, customer }) => `Order ${id}, ${customer}`}
            selectable
            selected={picked}
            onSelectedChange={setPicked}
            empty={
              <EmptyState
                title="No orders match"
                icon={<Icon icon={SearchIcon} />}
                action={
                  <Button
                    onClick={() => {
                      setQuery("");
                      setStatus("all");
                    }}
                  >
                    Show all orders
                  </Button>
                }
              />
            }
          />
          {found.length > PAGE ? (
            <Pagination page={at} pageSize={PAGE} total={found.length} onPageChange={setPage} />
          ) : null}
        </section>
      </div>
      <OrderSheet
        order={orders.find(({ id }) => id === shownId) ?? orders[0]}
        open={open}
        onClose={() => setOpen(false)}
        onMove={(to) => move([shownId], to)}
        onPrint={() => print(1)}
      />
      <Toaster />
    </div>
  );
}
