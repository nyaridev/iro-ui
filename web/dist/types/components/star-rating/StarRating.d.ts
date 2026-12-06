export interface StarRatingProps {
    value: number;
    onValueChange?: (value: number) => void;
    readOnly?: boolean;
    size?: "sm" | "md";
    /** What's rated, for screen readers (default "Rating"). */
    label?: string;
    /** `scrim`: on a dark picture (a lightbox), the empty stars in white. */
    tone?: "default" | "scrim";
    className?: string;
}
/** Five stars to rate with, or to show a rating. */
export declare function StarRating({ value, onValueChange, readOnly, size, label, tone, className, }: StarRatingProps): import("react").JSX.Element;
