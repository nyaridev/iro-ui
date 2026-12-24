// Template: Kiln Lane's customer mail. Open and done mails with a search, the picked one with the order it's about, and
// a reply that can start from a saved one and close the mail as it's sent. A narrow column shows the list or the mail.

// ── Dependencies ──────────────────────────
import { useState } from "react";
import {
  Avatar,
  type AvatarColor,
  Badge,
  Button,
  Collapsible,
  EmptyState,
  Icon,
  IconButton,
  Lightbox,
  ListItem,
  Menu,
  Segmented,
  StatusDot,
  TextArea,
  TextField,
  Toaster,
  toast,
} from "../../../src";
import { ArrowLeftIcon, ChatTextIcon, CheckIcon, InboxIcon, SearchIcon } from "../../../src/icons";
import { KilnMark } from "../KilnLane";
import { orderBy, pieces, STATUSES, shortDate, total } from "../kilnOrders";
import { potPhoto } from "../potPhoto";
import { ME, SAVED, THREADS, type Thread } from "./data";

// ── Constants ─────────────────────────────
const COLORS: Record<string, AvatarColor> = {
  crack: "cyan",
  glaze: "orange",
  seat: "purple",
  cafe: "green",
  care: "pink",
  thanks: "yellow",
};

/** The customer's photo: the mug, with its crack drawn over it. */
const CRACK = `<g fill="none" stroke="#10262b" stroke-linejoin="round">
<path stroke-width="3.5" d="m214 131 9 24-13 21 15 27-9 20 11 26"/>
<path stroke-width="1.8" d="m225 203 19 12 5 17M210 176l-15 8"/>
<path stroke="#d9efec" stroke-opacity=".5" stroke-width="1.2" d="m218 131 9 24-13 21 15 27-9 20 11 26"/>
</g></svg>`;
const CRACKED = {
  src: potPhoto("mug", "tide").replace(encodeURIComponent("</svg>"), encodeURIComponent(CRACK)),
  alt: "The mug, cracked from the rim down to the glaze line",
  width: 960,
  height: 760,
};

// ── Private helpers ───────────────────────
function CrackedMug() {
  return (
    <Lightbox
      images={[CRACKED]}
      trigger={
        <button type="button" className="tpl-inbox-photo" aria-label="Enlarge the photo" data-lab-state="click">
          <img src={CRACKED.src} alt={CRACKED.alt} />
        </button>
      }
    />
  );
}

/** The order it's about; it opens on what's in it and where it goes. */
function OrderLine({ id }: { id: string }) {
  const order = orderBy(id);
  if (!order) return null;
  const count = pieces(order);
  return (
    <Collapsible
      className="tpl-inbox-order"
      tone="inset"
      title={`Order ${id}`}
      summary={`${count} ${count === 1 ? "piece" : "pieces"}, $${total(order)}, ${shortDate(order.placed)}`}
      icon={<img src={potPhoto(order.items[0].piece, order.items[0].glaze)} alt="" />}
      actions={<Badge tone={STATUSES[order.status].tone}>{STATUSES[order.status].label}</Badge>}
    >
      <ul>
        {order.items.map(({ name, option, price, count: many }) => (
          <li key={`${name} ${option}`}>
            <span>
              {many > 1 ? `${many} × ` : ""}
              {name}
              <small>{option}</small>
            </span>
            ${price * many}
          </li>
        ))}
        <li>
          <span>{order.shipping ? "Shipping" : "Pickup"}</span>${order.shipping}
        </li>
      </ul>
      <p>
        {order.customer}, {order.address}
      </p>
    </Collapsible>
  );
}

// ── Public API ────────────────────────────
/** The inbox. */
export default function Inbox() {
  const [threads, setThreads] = useState(THREADS);
  const [box, setBox] = useState<"open" | "done">("open");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(THREADS[0].id);
  /** On a narrow column: the mail shows instead of the list. */
  const [reading, setReading] = useState(false);
  /** What's written so far, by mail, so switching loses nothing. */
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const needle = query.trim().toLowerCase();
  const inBox = threads.filter(({ done }) => done === (box === "done"));
  const found = inBox.filter(({ name, subject }) => `${name} ${subject}`.toLowerCase().includes(needle));
  const thread = threads.find(({ id }) => id === openId);
  const draft = thread ? (drafts[thread.id] ?? "") : "";

  const change = (id: string, to: Partial<Thread>) =>
    setThreads((before) => before.map((each) => (each.id === id ? { ...each, ...to } : each)));
  const open = (id: string) => {
    setOpenId(id);
    setReading(true);
    change(id, { unread: false });
  };
  /** Moves a mail to Done and goes on to the next open one. */
  const close = (id: string) => {
    change(id, { done: true, unread: false });
    setOpenId(threads.find((each) => !each.done && each.id !== id)?.id ?? null);
    setReading(false);
    toast({
      title: "Moved to Done",
      action: {
        label: "Undo",
        onClick: () => {
          change(id, { done: false });
          setBox("open");
          setOpenId(id);
        },
      },
    });
  };
  const send = ({ id, mails }: Thread) => {
    const mail = { id: `${id}-${mails.length + 1}`, from: "us" as const, time: "Today, 12:00", text: [draft.trim()] };
    change(id, { mails: [...mails, mail], time: "12:00", unread: false });
    setDrafts({ ...drafts, [id]: "" });
  };

  return (
    <div className="tpl-inbox">
      <div className="tpl-inbox-body" data-reading={reading || undefined}>
        <aside className="tpl-inbox-side">
          <div className="tpl-inbox-brand">
            <KilnMark />
            <h1>Kiln Lane mail</h1>
          </div>
          <TextField
            start={<Icon icon={SearchIcon} size={16} />}
            aria-label="Search mail"
            placeholder="Name or subject"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onClear={() => setQuery("")}
          />
          <Segmented
            aria-label="Mailbox"
            full
            options={[
              { value: "open", label: `Open ${threads.filter(({ done }) => !done).length}` },
              { value: "done", label: "Done" },
            ]}
            value={box}
            onValueChange={setBox}
          />
          {found.length > 0 ? (
            <ul key={box} className="tpl-inbox-list tpl-slides tpl-turn">
              {found.map(({ id, name, subject, time, unread }) => (
                <ListItem
                  key={id}
                  as="li"
                  data-unread={unread || undefined}
                  start={<Avatar name={name} color={COLORS[id]} size={32} />}
                  title={name}
                  description={subject}
                  meta={
                    <span className="tpl-inbox-when">
                      {time}
                      {unread ? <StatusDot tone="accent" label="Unread" /> : null}
                    </span>
                  }
                  selected={id === openId}
                  onClick={() => open(id)}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              title={needle ? "No mail matches" : "All answered"}
              icon={<Icon icon={needle ? SearchIcon : InboxIcon} />}
            />
          )}
        </aside>

        {thread ? (
          <section className="tpl-inbox-thread" aria-label={thread.subject}>
            <header className="tpl-inbox-top">
              <IconButton
                className="tpl-inbox-back"
                icon={<Icon icon={ArrowLeftIcon} />}
                label="Back to the list"
                onClick={() => setReading(false)}
              />
              <h2>{thread.subject}</h2>
              {thread.done ? (
                <Button onClick={() => change(thread.id, { done: false })}>Open again</Button>
              ) : (
                <Button icon={<Icon icon={CheckIcon} />} onClick={() => close(thread.id)}>
                  Done
                </Button>
              )}
            </header>
            <div key={thread.id} className="tpl-inbox-mails tpl-turn">
              {thread.order ? <OrderLine key={thread.order} id={thread.order} /> : null}
              {thread.mails.map(({ id, from, time, text, cracked }) => {
                const name = from === "us" ? ME : thread.name;
                return (
                  <article key={id} className="tpl-inbox-mail">
                    <Avatar name={name} color={from === "us" ? "blue" : COLORS[thread.id]} size={32} />
                    <header>
                      {name}
                      <time>{time}</time>
                    </header>
                    <div>
                      {text.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {cracked ? <CrackedMug /> : null}
                    </div>
                  </article>
                );
              })}
            </div>
            <form
              className="tpl-inbox-reply"
              onSubmit={(event) => {
                event.preventDefault();
                if (draft.trim()) send(thread);
              }}
            >
              <TextArea
                autoGrow
                rows={1}
                maxRows={8}
                aria-label={`Reply to ${thread.name}`}
                placeholder={`Reply to ${thread.name.split(" ")[0]}`}
                value={draft}
                onChange={(event) => setDrafts({ ...drafts, [thread.id]: event.target.value })}
              />
              <div>
                <Menu
                  side="top"
                  align="start"
                  trigger={
                    <Button aria-label="Saved replies" icon={<Icon icon={ChatTextIcon} />} data-lab-state="click">
                      <span className="tpl-inbox-wide">Saved replies</span>
                    </Button>
                  }
                  items={SAVED.map(({ label, text }) => ({
                    label,
                    onSelect: () =>
                      setDrafts({ ...drafts, [thread.id]: draft.trim() ? `${draft.trimEnd()}\n\n${text}` : text }),
                  }))}
                />
                {thread.done ? null : (
                  <Button
                    disabled={!draft.trim()}
                    onClick={() => {
                      send(thread);
                      close(thread.id);
                    }}
                  >
                    Send and mark done
                  </Button>
                )}
                <Button type="submit" variant="primary" disabled={!draft.trim()}>
                  Send
                </Button>
              </div>
            </form>
          </section>
        ) : (
          <EmptyState
            className="tpl-inbox-none"
            title="Nothing left to answer"
            icon={<Icon icon={InboxIcon} />}
            action={<Button onClick={() => setBox("done")}>Look at what's done</Button>}
          />
        )}
      </div>
      <Toaster />
    </div>
  );
}
