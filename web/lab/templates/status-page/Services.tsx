// The status page's services: how each one is now, a bar per day for the last 90, and its uptime. Pointing at a day, or
// stepping to one with the arrow keys, says above the rows what happened then; pressing one keeps it.

// ── Dependencies ──────────────────────────
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { Button, Icon } from "../../../src";
import { AlertTriangleIcon, CheckCircleIcon } from "../../../src/icons";
import { DAYS, type Incident, SERVICES } from "./data";
import { dayAt, dayOf, lasting, longDate, uptimeOf } from "./times";

// ── Constants ─────────────────────────────
const TODAY = DAYS - 1;
const ALL_DAYS = Array.from({ length: DAYS }, (_, day) => day);
/** Days a key steps by. */
const STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
  PageDown: -7,
  PageUp: 7,
  Home: -DAYS,
  End: DAYS,
};

// ── Types ─────────────────────────────────
interface ServicesProps {
  /** Everything that went wrong in the 90 days. */
  incidents: Incident[];
  /** The one still going on. */
  current: Incident | null;
  onRead: (id: string) => void;
}

// ── Private helpers ───────────────────────
const clamp = (day: number) => Math.min(TODAY, Math.max(0, day));

/** What a day's trouble was, in one sentence. */
function sentenceOf({ kind, minutes, services }: Incident) {
  const names = SERVICES.filter(({ id }) => services.includes(id)).map(({ name }, index) =>
    index === 0 ? name : name.toLowerCase(),
  );
  return `${names.join(" and ")} ${kind === "down" ? "down" : "delayed"} for ${lasting(minutes)}`;
}

// ── Public API ────────────────────────────
/** Every service, now and over the last 90 days. */
export function Services({ incidents, current, onRead }: ServicesProps) {
  const [day, setDay] = useState(TODAY);
  /** A pressed day stays, so the way up to "Read more" can't change it; pressing it again or elsewhere lets it go. */
  const [held, setHeld] = useState(false);
  const services = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!held) return;
    const letGo = (event: globalThis.PointerEvent) => {
      if (services.current && !event.composedPath().includes(services.current)) setHeld(false);
    };
    document.addEventListener("pointerdown", letGo);
    return () => document.removeEventListener("pointerdown", letGo);
  }, [held]);

  const troubles = incidents.map((incident) => ({ ...incident, day: dayOf(incident.from) }));
  const onDay = troubles.find((each) => each.day === day);
  const date = day === TODAY ? "Today" : longDate(dayAt(day));
  const reading = onDay ? sentenceOf(onDay) : "No trouble";

  /** The day under the pointer; none over the names and the figures. */
  const dayUnder = ({ clientX }: { clientX: number }) => {
    const box = track.current?.getBoundingClientRect();
    if (!box || clientX < box.left || clientX > box.right) return null;
    return clamp(Math.floor(((clientX - box.left) / box.width) * DAYS));
  };
  const press = (event: PointerEvent) => {
    const under = dayUnder(event);
    setHeld(under !== null && !(held && under === day));
    if (under !== null) setDay(under);
  };
  const follow = (event: PointerEvent) => {
    const under = dayUnder(event);
    if (under !== null && (!held || event.buttons > 0)) setDay(under);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    setDay(clamp(day + step));
  };

  return (
    <div className="tpl-status-services" ref={services}>
      <div className="tpl-status-reading">
        <p>
          <strong>{date}</strong>
          <span data-kind={onDay?.kind}>{reading}</span>
        </p>
        {onDay && (
          <Button size="sm" onClick={() => onRead(onDay.id)}>
            Read more
          </Button>
        )}
      </div>

      <div
        className="tpl-status-rows"
        role="slider"
        tabIndex={0}
        aria-label="Day"
        aria-valuemin={0}
        aria-valuemax={TODAY}
        aria-valuenow={day}
        aria-valuetext={`${date}. ${reading}`}
        onKeyDown={onKeyDown}
        onPointerDown={press}
        onPointerMove={follow}
      >
        {SERVICES.map(({ id, name }, row) => {
          const own = troubles.filter(({ services }) => services.includes(id));
          const troubled = current?.services.includes(id);
          return (
            <div key={id} className="tpl-status-row">
              <span className="tpl-status-name" data-kind={troubled ? current?.kind : undefined}>
                <Icon
                  icon={troubled ? AlertTriangleIcon : CheckCircleIcon}
                  size={18}
                  label={troubled ? "In trouble now" : "Working"}
                />
                {name}
              </span>
              <span className="tpl-status-track" ref={row === 0 ? track : undefined}>
                {ALL_DAYS.map((each) => (
                  <i
                    key={each}
                    data-kind={own.find((trouble) => trouble.day === each)?.kind}
                    data-read={each === day || undefined}
                  />
                ))}
              </span>
              <span className="tpl-status-uptime">{uptimeOf(own)}</span>
            </div>
          );
        })}
      </div>

      <div className="tpl-status-row tpl-status-legend">
        <span className="tpl-status-key">
          <span>
            <i data-kind="late" /> Delayed
          </span>
          <span>
            <i data-kind="down" /> Down
          </span>
        </span>
        <span className="tpl-status-span">
          <span>90 days ago</span>
          <span>Today</span>
        </span>
        <span className="tpl-status-uptime">Uptime</span>
      </div>
    </div>
  );
}
