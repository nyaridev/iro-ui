// Template: a customer's own orders at Kiln Lane. The picked order says when it comes and shows where it is: on a map with
// its stops, on the shelf of the kiln, or on the doormat. Under it is what's inside and where it goes. A delivery can be
// moved to another day or a neighbor, and a broken piece reported once it's there.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import {
  Avatar,
  Button,
  Icon,
  Notice,
  PropertyList,
  SectionTitle,
  Switch,
  Timeline,
  Toaster,
  toast,
} from "../../../src";
import { CalendarClockIcon, ChatAlertIcon, CheckIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import { potCutout, potShot } from "../shop/pots";
import { ChangeDelivery } from "./ChangeDelivery";
import {
  ADDRESS,
  CARRIER,
  type Change,
  CUSTOMER,
  listed,
  longDay,
  nameOf,
  paidFor,
  type Report,
  type Stage,
  type Step,
  TRACKED,
  type TrackedOrder,
  worthOf,
} from "./data";
import { ReportBroken } from "./ReportBroken";
import { RouteMap } from "./RouteMap";
import { DoorScene, KilnScene } from "./Scenes";

// ── Constants ─────────────────────────────
const STAGE_TONE: Record<Stage, "info" | "success"> = {
  road: "info",
  kiln: "info",
  delivered: "success",
};

// ── Private helpers ───────────────────────
/** An order's steps with the customer's change in the last one. */
function stepsWith({ steps }: TrackedOrder, change: Change | undefined): Step[] {
  if (!change) return steps;
  return steps.map((step) => {
    if (step.id !== "door") return step;
    return change.kind === "day"
      ? { ...step, time: longDay(change.day), description: "The day you picked" }
      : { ...step, description: `Or with ${change.name}, ${change.door}` };
  });
}

// ── Public API ────────────────────────────
/** The order tracking screen. */
export default function OrderTracking() {
  const [orderId, setOrderId] = useState(TRACKED[0].id);
  const [stop, setStop] = useState("worcester");
  const [changes, setChanges] = useState<Record<string, Change | undefined>>({});
  const [reports, setReports] = useState<Record<string, Report>>({});
  const [mailed, setMailed] = useState(true);
  const [changing, setChanging] = useState(false);
  const [reporting, setReporting] = useState(false);

  const order = TRACKED.find(({ id }) => id === orderId) ?? TRACKED[0];
  const { stage, movable } = order;
  const change = changes[order.id];
  const report = reports[order.id];
  const steps = stepsWith(order, change);
  const heading = stage === "road" && change?.kind === "day" ? `Arrives on ${longDay(change.day)}` : order.heading;

  const save = (to: Change | undefined) => {
    const before = change;
    setChanges({ ...changes, [order.id]: to });
    setChanging(false);
    if (!to && !before) return;
    toast({
      title: to ? "Delivery changed" : "Delivery as planned",
      description: to && (to.kind === "day" ? longDay(to.day) : `With ${to.name}, ${to.door}`),
      tone: "success",
      action: {
        label: "Undo",
        onClick: () => setChanges((all) => ({ ...all, [order.id]: before })),
      },
    });
  };

  return (
    <div className="tpl-tracking">
      <header className="tpl-tracking-top">
        <span className="tpl-tracking-brand">
          <KilnMark />
          Kiln Lane
        </span>
        <span className="tpl-tracking-who">
          <Avatar name={CUSTOMER} size={24} color="cyan" />
          {CUSTOMER}
        </span>
      </header>

      <div className="tpl-tracking-main">
        <nav className="tpl-tracking-orders" aria-label="Your orders">
          {TRACKED.map((each) => (
            <button
              key={each.id}
              type="button"
              aria-current={each === order ? "true" : undefined}
              onClick={() => setOrderId(each.id)}
            >
              <span className="tpl-tracking-pots">
                {each.items.map(({ shape, glaze }) => (
                  <img
                    key={`${shape} ${glaze}`}
                    src={potCutout(shape, each.stage === "kiln" ? "bare" : glaze)}
                    alt=""
                  />
                ))}
              </span>
              <span>
                <strong>Order {each.id}</strong>
                <span>{each.status}</span>
              </span>
            </button>
          ))}
        </nav>

        <div key={`${order.id} head`} className="tpl-tracking-head tpl-turn">
          <div>
            <h1>{heading}</h1>
            <p>{order.line}</p>
          </div>
          {movable ? (
            <Button icon={<Icon icon={CalendarClockIcon} />} data-lab-state="click" onClick={() => setChanging(true)}>
              Change the delivery
            </Button>
          ) : report ? null : (
            <Button icon={<Icon icon={ChatAlertIcon} />} data-lab-state="click" onClick={() => setReporting(true)}>
              Report a broken piece
            </Button>
          )}
        </div>

        {report ? (
          <Notice
            tone="success"
            title={
              report.fix === "new"
                ? `${listed(report.pieces)} will leave the studio tomorrow`
                : `$${worthOf(report.pieces)} will be back on your card within three days`
            }
          >
            We're sorry it broke. Keep or throw away what's left of it.
          </Notice>
        ) : null}

        <div key={`${order.id} where`} className="tpl-tracking-where tpl-turn">
          {stage === "road" ? <RouteMap steps={steps} picked={stop} onPick={setStop} /> : null}
          {stage === "kiln" ? <KilnScene order={order.id} items={order.items} /> : null}
          {stage === "delivered" ? <DoorScene order={order.id} /> : null}
          <section className="tpl-tracking-steps" aria-label="So far and next">
            <Timeline
              items={steps.map(({ id, title, time, description, state }) => ({
                id,
                time,
                description,
                icon: state === "done" ? <Icon icon={CheckIcon} /> : undefined,
                tone: state === "now" ? STAGE_TONE[stage] : "neutral",
                title:
                  stage === "road" ? (
                    <button
                      type="button"
                      className="tpl-tracking-pick"
                      data-state={state}
                      aria-pressed={stop === id}
                      onClick={() => setStop(id)}
                    >
                      {title}
                    </button>
                  ) : (
                    <span className="tpl-tracking-pick" data-state={state}>
                      {title}
                    </span>
                  ),
              }))}
            />
            {stage === "kiln" ? (
              <Switch label="Email me when it's out of the kiln" checked={mailed} onCheckedChange={setMailed} />
            ) : null}
          </section>
        </div>

        <div key={`${order.id} more`} className="tpl-tracking-more tpl-turn">
          <section>
            <SectionTitle level={2}>What's inside</SectionTitle>
            <ul className="tpl-tracking-items">
              {order.items.map((item) => (
                <li key={nameOf(item)}>
                  <img src={potShot(item.shape, stage === "kiln" ? "bare" : item.glaze)} alt="" />
                  <span>
                    <strong>{nameOf(item)}</strong>
                    {item.count} × ${item.price}
                  </span>
                  <b>${item.count * item.price}</b>
                </li>
              ))}
            </ul>
            <p className="tpl-tracking-paid">
              <span>Paid, with ${order.shipping} for shipping</span>
              <b>${paidFor(order)}</b>
            </p>
          </section>
          <section>
            <SectionTitle level={2}>{stage === "delivered" ? "Where it went" : "Where it goes"}</SectionTitle>
            <PropertyList
              properties={[
                { label: "Name", value: CUSTOMER },
                { label: "Address", value: ADDRESS },
                {
                  label: "If you're out",
                  value: change?.kind === "neighbor" ? `${change.name}, ${change.door}` : "On the doormat",
                },
                {
                  label: "Carrier",
                  value:
                    stage === "kiln" ? null : (
                      <a
                        className="tpl-link"
                        href={`https://example.com/track/KL-${order.id}-MA`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Track at {CARRIER}
                      </a>
                    ),
                },
                {
                  label: "Parcel",
                  value: stage === "kiln" ? null : `KL-${order.id}-MA`,
                  copy: `KL-${order.id}-MA`,
                  mono: true,
                },
              ]}
            />
            <a
              className="tpl-link tpl-tracking-write"
              href={`mailto:hello@kilnlane.example?subject=Order%20${order.id}`}
            >
              Write to the studio
            </a>
          </section>
        </div>
      </div>

      {movable ? (
        <ChangeDelivery
          open={changing}
          onClose={() => setChanging(false)}
          days={movable}
          planned={stage === "road" ? "Tomorrow, 13:00 to 17:00" : "Around Sat, Nov 28"}
          change={change}
          onSave={save}
        />
      ) : null}
      <ReportBroken
        open={reporting}
        onClose={() => setReporting(false)}
        items={order.items}
        onSend={(to) => {
          setReports({ ...reports, [order.id]: to });
          setReporting(false);
        }}
      />
      <Toaster />
    </div>
  );
}
