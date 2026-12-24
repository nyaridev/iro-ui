// What you do in one column happens in the others too, so a page or a template can be compared in the same state: every
// press, key, drag, scroll, typed text and what's pointed at is sent on to the same element (`twin.ts`) in each other column. The column in
// use leads; the rest follow. One page has one focus, one pointer and one document, so a follower gets a pretend focus,
// a pointer of its own, and popups that don't take the leader's presses for presses outside them.

// ── Dependencies ──────────────────────────
import { EditorView } from "@codemirror/view";
import { flushSync } from "react-dom";
import { scopeToasts } from "../../src/components/toaster/scope";
import { twinOf } from "./twin";

// ── Constants ─────────────────────────────
const PRESSES = [
  "pointerdown",
  "mousedown",
  "pointerup",
  "mouseup",
  "pointercancel",
  "lostpointercapture",
  "click",
  "dblclick",
  "contextmenu",
];
const MOVES = [
  "pointermove",
  "mousemove",
  "pointerover",
  "pointerout",
  "pointerenter",
  "pointerleave",
  "mouseover",
  "mouseout",
  "mouseenter",
  "mouseleave",
];
const OTHERS = ["keydown", "keyup", "wheel", "dragenter", "dragover", "dragleave", "drop"];
/** Base UI asks these where they were, too; the pointer events already say what they do. */
const TOUCHES = ["touchstart", "touchmove", "touchend"];
const SENT = [...PRESSES, ...MOVES, ...OTHERS];
/** What an event is made of, besides its place, its pointer and its elements. */
const DETAILS = [
  "bubbles",
  "cancelable",
  "composed",
  "detail",
  "button",
  "buttons",
  "altKey",
  "ctrlKey",
  "metaKey",
  "shiftKey",
  "key",
  "code",
  "keyCode",
  "location",
  "repeat",
  "pointerType",
  "isPrimary",
  "pressure",
  "movementX",
  "movementY",
  "deltaX",
  "deltaY",
  "deltaMode",
  "dataTransfer",
  "inputType",
  "data",
];
/** Pointer ids from here up are a follower's: the browser knows none of them. */
const FOLLOWER_POINTERS = 10_000;
/** What a component listens for on the document until a press ends. */
const PRESS_WATCH = ["pointermove", "mousemove", "pointerup", "mouseup", "pointercancel"];
/** How long a slider's followers keep up after the pointer lets go, in ms. */
const SETTLE = 200;

// ── Types ─────────────────────────────────
type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** A listener a follower's component put on the document or the window during a press. */
interface Watcher {
  column: Element;
  type: string;
  listener: EventListenerOrEventListenerObject;
  once: boolean;
  signal?: AbortSignal;
}

// ── State ─────────────────────────────────
let lead: Element | null = null;
/** The element each column has the focus on; the leader's is the real one. */
const focused = new WeakMap<Element, Element | null>();
/** Events made here: they stay in their column. */
const sent = new WeakSet<Event>();
/** The elements that captured each of a follower's pointers. */
const captured = new Map<number, Set<Element>>();
/** The media made silent because it plays in a follower. */
const silenced = new WeakSet<HTMLMediaElement>();
/** The box of what the pointer went down on, in each column: a drag is measured from there, however far it goes. */
let press: Map<Element, DOMRect> | null = null;
/** The follower an event is being sent into, and what its components watch the document for since. */
let sending: Element | null = null;
let watchers: Watcher[] = [];
/** The control a click on its label is about to click by itself, as it will in each follower. */
let labelled: Element | null = null;

// ── Private helpers ───────────────────────
const columns = () => [...document.querySelectorAll(".lab-compare > .lab-column")];
const columnOf = (node: EventTarget | null) => (node instanceof Element ? node.closest(".lab-column") : null);
const leader = () => (lead?.isConnected ? lead : (columns()[0] ?? null));
const followsAlong = (node: Element) => {
  const column = columnOf(node);
  return column !== null && columns().length > 1 && column !== leader();
};

/** An element's path, as an event going to it would have. */
function pathOf(node: Element): EventTarget[] {
  const path: EventTarget[] = [];
  for (let at: Node | null = node; at; at = at.parentNode) path.push(at);
  return [...path, window];
}

/** An event's path with its twins' after it: a popup in any column then finds a press on its twin to be its own. */
function sharePath(event: Event, targets: Element[]) {
  const path = targets.flatMap(pathOf);
  Object.defineProperty(event, "composedPath", { value: () => path, configurable: true });
}

/** The same event for a follower's `node`: at the same place in it, from a pointer of the follower's own. */
function copyOf(event: Event, target: Element, node: Element, column: Element, index: number): Event {
  const from = event as unknown as Record<string, unknown>;
  const init: Record<string, unknown> = { view: window };
  for (const name of DETAILS) if (name in event) init[name] = from[name];
  if (event instanceof MouseEvent) {
    const home = columnOf(target);
    const both = home !== null && press?.has(home) && press.has(column);
    const box = (both && press?.get(home)) || target.getBoundingClientRect();
    const own = (both && press?.get(column)) || node.getBoundingClientRect();
    init.clientX = own.left + ((event.clientX - box.left) / (box.width || 1)) * own.width;
    init.clientY = own.top + ((event.clientY - box.top) / (box.height || 1)) * own.height;
    const other = event.relatedTarget;
    init.relatedTarget =
      home && other instanceof Element && home.contains(other) ? nearest(other, home, column).node : null;
  }
  if (event instanceof PointerEvent) init.pointerId = event.pointerId + FOLLOWER_POINTERS * (index + 1);
  const copy = new (event.constructor as typeof Event)(event.type, init);
  sent.add(copy);
  return copy;
}

/** Runs a follower's part and lets React finish with it, so the next one finds the page as it left it. */
function runIn(column: Element | null, part: () => void) {
  const before = sending;
  sending = column;
  try {
    flushSync(part);
  } finally {
    sending = before;
  }
}

const send = (node: Element, event: Event) => runIn(columnOf(node), () => node.dispatchEvent(event));

/** Puts a value in a follower's control as if it were typed or picked there. */
function put(control: Control, value: string, event: Event) {
  const kind =
    control instanceof HTMLSelectElement
      ? HTMLSelectElement
      : control instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement
        : HTMLInputElement;
  // Past React's own setter, which would take the value for one it already knows.
  Object.getOwnPropertyDescriptor(kind.prototype, "value")?.set?.call(control, value);
  sent.add(event);
  send(control, event);
}

/** Moves a follower's focus without the browser's: its components hear it, and the leader keeps the real one. */
function pretendFocus(column: Element, node: Element | null) {
  const before = focused.get(column) ?? null;
  if (before === node) return;
  focused.set(column, node);
  const tell = (to: Element, type: string, relatedTarget: Element | null) => {
    const event = new FocusEvent(type, { bubbles: true, composed: true, relatedTarget });
    sent.add(event);
    to.dispatchEvent(event);
  };
  if (before?.isConnected) tell(before, "focusout", node);
  if (node) tell(node, "focusin", before);
}

/** Keeps the followers' sliders at the leader's value while one is dragged. Not the drag itself: Base UI follows it on
 *  the document, where every column's pointer would pass. */
function followSlider(slider: Element, column: Element) {
  let until = Number.POSITIVE_INFINITY;
  const letGo = (event: Event) => {
    if (event.isTrusted) until = performance.now() + SETTLE;
  };
  for (const type of ["pointerup", "pointercancel"]) window.addEventListener(type, letGo, { capture: true });
  const step = () => {
    for (const input of slider.querySelectorAll<HTMLInputElement>("input[type=range]"))
      for (const other of columns()) {
        const twin = other === column ? null : twinOf(input, column, other);
        if (twin instanceof HTMLInputElement && twin.value !== input.value && !twin.disabled)
          put(twin, input.value, new Event("input", { bubbles: true }));
      }
    if (performance.now() < until && slider.isConnected) return void requestAnimationFrame(step);
    for (const type of ["pointerup", "pointercancel"]) window.removeEventListener(type, letGo, { capture: true });
  };
  requestAnimationFrame(step);
}

/** Gives the followers' prompt editors the leader's text and selection. */
function followEditor(editor: Element, column: Element) {
  const view = EditorView.findFromDOM(editor as HTMLElement);
  if (!view) return;
  for (const other of columns()) {
    const twin = other === column ? null : twinOf(editor, column, other);
    const own = twin && EditorView.findFromDOM(twin as HTMLElement);
    if (!own || own.state.doc.eq(view.state.doc)) continue;
    own.dispatch({
      changes: { from: 0, to: own.state.doc.length, insert: view.state.doc },
      selection: view.state.selection,
    });
  }
}

/** The element an event is for in every other column that shows it, the closest control when what's in it differs. */
function twinsOf(target: Element, column: Element) {
  const control = target.closest("button, a, label, [role]");
  return columns().flatMap((other, index) => {
    if (other === column) return [];
    const node =
      twinOf(target, column, other) ?? (control && column.contains(control) ? twinOf(control, column, other) : null);
    return node ? [{ at: target, node, other, index }] : [];
  });
}

/** The closest part around `target` that the other column shows too, and its twin there. */
function nearest(target: Element, column: Element, other: Element): { at: Element; node: Element } {
  for (let at: Element | null = target; at && at !== column; at = at.parentElement) {
    const node = twinOf(at, column, other);
    if (node) return { at, node };
  }
  return { at: column, node: other };
}

const nearestOf = (target: Element, column: Element) =>
  columns().flatMap((other, index) => (other === column ? [] : [{ ...nearest(target, column, other), other, index }]));

// ── Event handlers ────────────────────────
/** Presses, moves, keys, the wheel and drops. */
function onAction(event: Event) {
  const target = event.target;
  const column = columnOf(target);
  if (!event.isTrusted || !column || !(target instanceof Element) || columns().length < 2) return;
  // Pointing alone doesn't take the lead, which has the focus, but in a menu or a list it moves the focus too.
  const pointing = MOVES.includes(event.type) && !press;
  if (!pointing || target.closest("[role=menu], [role=listbox]")) lead = column;
  // Entering and leaving are told to each element on its own, the rest to all around it.
  const twins = pointing && event.bubbles ? nearestOf(target, column) : twinsOf(target, column);
  sharePath(event, [target, ...twins.map(({ node }) => node)]);
  if (TOUCHES.includes(event.type)) return;

  if (event.type === "pointerdown") {
    press = new Map([[column, target.getBoundingClientRect()]]);
    for (const { node, other } of twins) press.set(other, node.getBoundingClientRect());
  }
  const slider = target.closest(".iro-slider");
  const onSlider = slider?.querySelector("input[type=range]") && target.closest(".iro-slider-control");
  if (slider && onSlider && event.type === "pointerdown") followSlider(slider, column);
  const editor = target.closest(".cm-editor");
  if (editor) setTimeout(() => followEditor(editor, column));
  const byLabel = event.type === "click" && target === labelled;
  if (event.type === "click") {
    const control = target.closest("label")?.control ?? null;
    labelled = byLabel || control?.contains(target) ? null : control;
    setTimeout(() => {
      labelled = null;
    });
  }
  // A slider's keys are sent on like any other's.
  const skipped = byLabel || (onSlider && event instanceof MouseEvent && event.type !== "dblclick") || editor;
  if (!skipped)
    for (const { at, node, other, index } of twins) {
      if (!node.isConnected) continue;
      const copy = copyOf(event, at, node, other, index);
      sharePath(copy, [node, target, ...twins.map((each) => each.node)]);
      send(node, copy);
      // The browser lets go of a pointer it captured once it's up; a follower's pretend capture lets go the same way.
      if (copy instanceof PointerEvent && (copy.type === "pointerup" || copy.type === "pointercancel"))
        captured.delete(copy.pointerId);
    }
  if (event.type === "pointerup" || event.type === "pointercancel") {
    // The capture's end comes after, from the same place. A new press may have begun by then.
    const ended = press;
    setTimeout(() => {
      if (press === ended) press = null;
    });
  }
}

/** Typed text, a picked option and picked files. Checkboxes and radios follow by their clicks. */
function onValue(event: Event) {
  const target = event.target as Control;
  const column = columnOf(target);
  if (!event.isTrusted || !column || columns().length < 2) return;
  const editor = target.closest(".cm-editor");
  if (editor) return void setTimeout(() => followEditor(editor, column));
  if (!("value" in target) || target.type === "checkbox" || target.type === "radio") return;
  lead = column;
  for (const { node, other, index } of twinsOf(target, column)) {
    if (node.tagName !== target.tagName) continue;
    const copy = copyOf(event, target, node, other, index);
    if (target.type === "file") {
      (node as HTMLInputElement).files = (target as HTMLInputElement).files;
      send(node, copy);
    } else put(node as Control, target.value, copy);
  }
}

/** The leader's focus, which the followers pretend to have. Moving from one column to another isn't leaving either. */
function onFocus(event: FocusEvent) {
  const target = event.target;
  const column = columnOf(target);
  if (!event.isTrusted || !column || !(target instanceof Element) || columns().length < 2) return;
  const across = columnOf(event.relatedTarget);
  if (event.type === "focusout") {
    if (across && across !== column) event.stopImmediatePropagation();
    else if (!across && document.hasFocus())
      for (const other of columns()) if (other !== column) pretendFocus(other, null);
    if (!event.relatedTarget) focused.set(column, null);
    return;
  }
  lead = column;
  const before = focused.get(column) ?? null;
  if (before === target) event.stopImmediatePropagation();
  else if (across && across !== column && before?.isConnected) pretendFocus(column, null);
  focused.set(column, target);
  for (const other of columns()) if (other !== column) pretendFocus(other, twinOf(target, column, other));
}

/** Lists and boxes scroll along, as far through as the leader's. The page itself scrolls for all columns. */
function onScroll({ target }: Event) {
  if (!(target instanceof Element) || target instanceof HTMLInputElement) return;
  const column = columnOf(target);
  if (!column || column === target || column !== leader()) return;
  const part = (at: number, room: number) => (room > 0 ? at / room : 0);
  for (const other of columns()) {
    const twin = other === column ? null : twinOf(target, column, other);
    if (!twin) continue;
    const top =
      part(target.scrollTop, target.scrollHeight - target.clientHeight) * (twin.scrollHeight - twin.clientHeight);
    const left =
      part(target.scrollLeft, target.scrollWidth - target.clientWidth) * (twin.scrollWidth - twin.clientWidth);
    if (Math.abs(twin.scrollTop - top) > 1 || Math.abs(twin.scrollLeft - left) > 1)
      twin.scrollTo({ top, left, behavior: "instant" });
  }
}

/** One column is heard: the others play along in silence. */
function onPlay({ target }: Event) {
  if (!(target instanceof HTMLMediaElement) || !columnOf(target)) return;
  if (followsAlong(target)) {
    if (target.volume > 0) silenced.add(target);
    target.volume = 0;
  } else if (silenced.delete(target)) target.volume = 1;
}

/** A follower's own click on a file input would open a second file picker. */
function onOwnClick(event: Event) {
  const target = event.target;
  if (!event.isTrusted && target instanceof HTMLInputElement && target.type === "file" && followsAlong(target))
    event.preventDefault();
}

/** A sent event ends at the body, before the document's and the window's listeners: every column's are there, and the
 *  leader's own event reaches them all. Only its own column's watchers hear it. A follower's link goes nowhere. */
function onBody(event: Event) {
  // The first column's shortcut would keep the others' from theirs. In fullscreen the frame has shortcuts too.
  if (event.isTrusted && event.type === "keydown" && columns().length > 1 && !document.querySelector(".lab[data-full]"))
    Object.defineProperty(event, "defaultPrevented", { value: event.defaultPrevented });
  if (!sent.has(event)) return;
  event.stopPropagation();
  const column = columnOf(event.target);
  for (const watcher of watchers.filter(({ column: own, type }) => own === column && type === event.type)) {
    if (watcher.once) watchers = watchers.filter((each) => each !== watcher);
    if (watcher.signal?.aborted) continue;
    if (typeof watcher.listener === "function") watcher.listener.call(document, event);
    else watcher.listener.handleEvent(event);
  }
  if (event.type === "click" && event.target instanceof Element && event.target.closest("a[href]"))
    event.preventDefault();
}

/** Keeps a follower's watchers off the document, where they would take the leader's pointer for their own. */
function watchFor(node: Document | Window) {
  const { addEventListener, removeEventListener } = node;
  node.addEventListener = (
    type: string,
    listener: Watcher["listener"],
    options?: boolean | AddEventListenerOptions,
  ) => {
    const { capture, once = false, signal } = typeof options === "object" ? options : { capture: options };
    if (sending && !capture && PRESS_WATCH.includes(type))
      watchers.push({ column: sending, type, listener, once, signal: signal ?? undefined });
    else addEventListener.call(node, type, listener, options);
  };
  node.removeEventListener = (
    type: string,
    listener: Watcher["listener"],
    options?: boolean | EventListenerOptions,
  ) => {
    watchers = watchers.filter((each) => each.type !== type || each.listener !== listener);
    removeEventListener.call(node, type, listener, options);
  };
  return () => Object.assign(node, { addEventListener, removeEventListener });
}

/** What a follower does later is still its own: a toast after a wait shows in its column, not in the leader's.
 *  shortcut: only `setTimeout` and a few promises after it; follow `setInterval` too when a page's toasts come from one. */
function watchTimers() {
  const { setTimeout } = window;
  window.setTimeout = ((run: TimerHandler, ms?: number, ...rest: unknown[]) => {
    const column = sending;
    if (!column || typeof run !== "function") return setTimeout(run, ms, ...rest);
    return setTimeout(async () => {
      runIn(column, () => run(...rest));
      // The promises it settles run right after it.
      sending = column;
      for (let turn = 0; turn < 8; turn++) await null;
      sending = null;
    }, ms);
  }) as typeof setTimeout;
  return () => {
    window.setTimeout = setTimeout;
  };
}

// ── Public API ────────────────────────────
scopeToasts(() => sending ?? leader());

/** Starts mirroring; returns how to stop. With one column open it does nothing. */
export function startMirror(): () => void {
  const listeners: [string[], (event: never) => void][] = [
    [[...SENT, ...TOUCHES], onAction],
    [["input", "change"], onValue],
    [["focusin", "focusout"], onFocus],
    [["scroll"], onScroll],
    [["play"], onPlay],
    [["click"], onOwnClick],
  ];
  const each = (does: "addEventListener" | "removeEventListener") => {
    for (const [types, listener] of listeners)
      for (const type of types)
        window[does](
          type,
          listener as EventListener,
          { capture: true, passive: type !== "click" } as EventListenerOptions,
        );
    for (const type of [...SENT, "input", "change", "focusin", "focusout"]) document.body[does](type, onBody);
  };
  each("addEventListener");
  const unwatch = [watchFor(document), watchFor(window), watchTimers()];

  const { focus, blur } = HTMLElement.prototype;
  const { setPointerCapture, releasePointerCapture, hasPointerCapture } = Element.prototype;
  HTMLElement.prototype.focus = function (options) {
    const column = followsAlong(this) && columnOf(this);
    if (!column) return focus.call(this, options);
    pretendFocus(column, this);
    // Base UI queues one focus for the whole page: of popups that open together, only the last one's comes. The leader's
    // popup takes it over, unless the focus is in there already.
    const main = leader();
    const twin = main && twinOf(this, column, main);
    const popup = twin?.closest(".iro-root-layer > *");
    if (twin instanceof HTMLElement && popup && !popup.contains(document.activeElement)) focus.call(twin, options);
  };
  HTMLElement.prototype.blur = function () {
    const column = followsAlong(this) && columnOf(this);
    if (!column) blur.call(this);
    else if (focused.get(column) === this) pretendFocus(column, null);
  };
  // Selecting a field's text moves the real focus there. A follower's text comes from the leader, so it needs none.
  const selects = [HTMLInputElement, HTMLTextAreaElement].map(({ prototype }) => {
    const { select } = prototype;
    prototype.select = function (this: HTMLInputElement & HTMLTextAreaElement) {
      if (!followsAlong(this)) select.call(this);
    };
    return () => {
      prototype.select = select;
    };
  });
  Element.prototype.setPointerCapture = function (id) {
    if (id < FOLLOWER_POINTERS) return setPointerCapture.call(this, id);
    captured.set(id, (captured.get(id) ?? new Set()).add(this));
  };
  Element.prototype.releasePointerCapture = function (id) {
    if (id < FOLLOWER_POINTERS) return releasePointerCapture.call(this, id);
    captured.get(id)?.delete(this);
  };
  Element.prototype.hasPointerCapture = function (id) {
    return id < FOLLOWER_POINTERS ? hasPointerCapture.call(this, id) : (captured.get(id)?.has(this) ?? false);
  };

  return () => {
    for (const stop of [...unwatch, ...selects]) stop();
    each("removeEventListener");
    Object.assign(HTMLElement.prototype, { focus, blur });
    Object.assign(Element.prototype, { setPointerCapture, releasePointerCapture, hasPointerCapture });
  };
}
