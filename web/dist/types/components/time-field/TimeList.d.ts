export interface TimeListProps {
    value: string;
    onValueChange: (value: string) => void;
    seconds: boolean;
    min?: string;
    max?: string;
}
/** The columns a time is picked from. */
export declare function TimeList({ seconds, ...rest }: TimeListProps): import("react").JSX.Element;
