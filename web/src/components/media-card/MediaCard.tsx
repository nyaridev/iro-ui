// MediaCard: a picture card with its title and type over the picture, as a grid of models or files shows them. Without a
// picture it shows the empty face in its color. A mark pins a status pill to the corner and outlines the card in its
// tone; NSFW pictures stay blurred until clicked while `blurNsfw` is on. The info and favorite buttons show while the
// card is pointed at or holds focus (always on touch screens), and a favorite's heart stays.

// ── Dependencies ──────────────────────────
import { type ComponentProps, type CSSProperties, type ReactNode, useState } from "react";
import { HeartIcon, InfoIcon } from "../../icons";
import type { AvatarColor } from "../avatar/Avatar";
import { FallbackFace } from "../fallback-face/FallbackFace";
import { Icon } from "../icon/Icon";
import { IconButton } from "../icon-button/IconButton";
import { cx } from "../shared/cx";
import { EyeOffGlyph } from "../shared/glyphs";

// ── Types ─────────────────────────────────
export interface MediaCardMark {
  label: string;
  /** As an element: `<Icon icon={CheckIcon} />`. */
  icon: ReactNode;
  /** `success` green, `warning` yellow, `accent` pulsing (something under way, a download). */
  tone: "success" | "warning" | "accent";
}

export interface MediaCardProps
  extends Omit<ComponentProps<"div">, "children" | "title" | "color" | "onClick" | "onDoubleClick"> {
  title: string;
  /** What it is ("LoRA"), on the line under the title. */
  typeLabel: string;
  /** The type's icon, as an element; the empty face shows it too. */
  icon: ReactNode;
  /** The empty face's palette color (default blue). */
  color?: AvatarColor;
  /** The picture's URL; without it (or `picture`) the card shows its empty face. */
  src?: string | null;
  /** Drawn in place of `src`'s picture: a PlaceholderArt, a video's poster. */
  picture?: ReactNode;
  /** A short tag in the picture's top-left corner (a base model). */
  tag?: string;
  /** Small text at the end of the type line (a file size). */
  meta?: ReactNode;
  /** A status pill in the top-right corner, with the card outlined in its tone. */
  mark?: MediaCardMark | null;
  selected?: boolean;
  /** The picture is NSFW. */
  nsfw?: boolean;
  /** Blur NSFW pictures until clicked. */
  blurNsfw?: boolean;
  /** The picture's width over its height (default 3 / 4). */
  ratio?: number;
  /** Under the picture, past a line (a source's stats). */
  footer?: ReactNode;
  onClick?: () => void;
  onDoubleClick?: () => void;
  /** A middle click (open in the background, as a browser does). */
  onMiddleClick?: () => void;
  favorite?: boolean;
  /** Shows the heart button. */
  onFavorite?: () => void;
  /** Shows the info button beside the heart. */
  onInfo?: () => void;
  /** What the info button opens (default "Info"). */
  infoLabel?: string;
}

// ── Public API ────────────────────────────
/** A picture card for a grid: title, type, tag, status mark, favorite and info. */
export function MediaCard({
  title,
  typeLabel,
  icon,
  color,
  src,
  picture,
  tag,
  meta,
  mark,
  selected,
  nsfw,
  blurNsfw,
  ratio = 3 / 4,
  footer,
  onClick,
  onDoubleClick,
  onMiddleClick,
  favorite,
  onFavorite,
  onInfo,
  infoLabel = "Info",
  className,
  style,
  ...rest
}: MediaCardProps) {
  const [revealed, setRevealed] = useState(false);
  // Switching the blur forgets what was clicked open, so switching it back blurs everything.
  const [blurWas, setBlurWas] = useState(blurNsfw);
  if (blurWas !== blurNsfw) {
    setBlurWas(blurNsfw);
    setRevealed(false);
  }
  const veiled = Boolean((src || picture) && nsfw && blurNsfw && !revealed);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: a middle click opens it in the background, as in a browser; the card's buttons are the keyboard path.
    <div
      data-selected={selected || undefined}
      data-mark={mark?.tone}
      className={cx("iro-media-card", className)}
      style={{ "--card-ratio": String(ratio), ...style } as CSSProperties}
      // On the whole card, so it works over the veil too; no autoscroll cursor when a middle click does something.
      onMouseDown={onMiddleClick ? (event) => event.button === 1 && event.preventDefault() : undefined}
      onAuxClick={
        onMiddleClick
          ? (event) => {
              if (event.button !== 1) return;
              event.preventDefault();
              onMiddleClick();
            }
          : undefined
      }
      {...rest}
    >
      <button
        type="button"
        className="iro-media-card-main"
        aria-pressed={selected}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
      >
        <span className="iro-media-card-picture" data-veiled={veiled || undefined}>
          {picture ??
            (src ? (
              <img src={src} alt="" loading="lazy" decoding="async" draggable={false} />
            ) : (
              <FallbackFace icon={icon} color={color} />
            ))}
        </span>
        <span className="iro-media-card-shade" />
        {/* First, so the button's name starts with the title. */}
        <span className="iro-media-card-text">
          <span className="iro-media-card-title">{title}</span>
          <span className="iro-media-card-type">
            {icon}
            {typeLabel}
            {meta ? <span className="iro-media-card-meta">{meta}</span> : null}
          </span>
        </span>
        {tag ? <span className="iro-media-card-tag">{tag}</span> : null}
        {mark ? (
          <span className="iro-media-card-mark">
            {mark.icon}
            {mark.label}
          </span>
        ) : null}
      </button>
      {selected || mark ? <span className="iro-media-card-ring" aria-hidden="true" /> : null}
      {veiled ? (
        <button type="button" className="iro-media-card-reveal" onClick={() => setRevealed(true)}>
          <span className="iro-media-card-reveal-tag">
            <EyeOffGlyph />
            NSFW
          </span>
          <span className="iro-media-card-reveal-hint">Click to reveal</span>
        </button>
      ) : null}
      {onFavorite || onInfo ? (
        <div className="iro-media-card-corner">
          {onInfo ? (
            <IconButton
              variant="overlay"
              size="sm"
              icon={<Icon icon={InfoIcon} />}
              label={infoLabel}
              aria-label={`${infoLabel}: ${title}`}
              onClick={onInfo}
            />
          ) : null}
          {onFavorite ? (
            <IconButton
              variant="overlay"
              size="sm"
              className="iro-media-card-heart"
              icon={<Icon icon={HeartIcon} />}
              label="Favorite"
              aria-label={`Favorite: ${title}`}
              active={Boolean(favorite)}
              onClick={onFavorite}
            />
          ) : null}
        </div>
      ) : null}
      {footer ? <div className="iro-media-card-footer">{footer}</div> : null}
    </div>
  );
}
