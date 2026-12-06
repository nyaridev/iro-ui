import type { ComponentProps, ReactNode } from "react";
/** One cell: what it counts, the number, and optionally an icon and a line under it. */
export interface StatStripItem {
    /** Unique within the strip. */
    label: string;
    value: ReactNode;
    icon?: ReactNode;
    /** A muted line under the value: "about 12 epochs". */
    sub?: ReactNode;
}
export interface StatStripProps extends Omit<ComponentProps<"div">, "children"> {
    stats: StatStripItem[];
    /** Skeletons in place of the values while they load. */
    loading?: boolean;
}
/** A strip of headline numbers, divided by hairlines. */
export declare function StatStrip({ stats, loading, className, ...rest }: StatStripProps): import("react").JSX.Element;
