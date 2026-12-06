import { type ComponentProps } from "react";
export interface SyntaxTextProps extends Omit<ComponentProps<"code">, "children"> {
    text: string;
}
/** A prompt in the syntax's colors, read-only. */
export declare function SyntaxText({ text, className, ...rest }: SyntaxTextProps): import("react").JSX.Element;
