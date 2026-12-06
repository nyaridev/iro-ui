import { type ComponentProps, type ReactNode } from "react";
import type { AvatarColor } from "../avatar/Avatar";
export interface MediaCardMark {
    label: string;
    /** As an element: `<Icon icon={CheckIcon} />`. */
    icon: ReactNode;
    /** `success` green, `warning` yellow, `accent` pulsing (something under way, a download). */
    tone: "success" | "warning" | "accent";
}
export interface MediaCardProps extends Omit<ComponentProps<"div">, "children" | "title" | "color" | "onClick" | "onDoubleClick"> {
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
/** A picture card for a grid: title, type, tag, status mark, favorite and info. */
export declare function MediaCard({ title, typeLabel, icon, color, src, picture, tag, meta, mark, selected, nsfw, blurNsfw, ratio, footer, onClick, onDoubleClick, onMiddleClick, favorite, onFavorite, onInfo, infoLabel, className, style, ...rest }: MediaCardProps): import("react").JSX.Element;
