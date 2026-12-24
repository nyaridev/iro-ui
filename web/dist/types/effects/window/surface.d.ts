import { type WindowPicture } from "./picture/picture";
import { type Sparks } from "./sparks";
export type Uniforms = Record<string, number | readonly number[]>;
/** How far past the window the canvas reaches, in CSS pixels. The viewport's edge cuts it off anyway. */
export interface Room {
    top: number;
    right: number;
    bottom: number;
    left: number;
}
interface Timing {
    room: Room;
    /** How long it plays, in ms. */
    duration: number;
    opening: boolean;
    /** Full motion, or smooth. */
    full: boolean;
    /** Colors of its own, by uniform: any CSS color. */
    colors?: Record<string, string>;
}
/** A shader with everything `HEAD` declares already set. */
export interface Shader {
    /** Makes it the one that draws, with these uniforms. */
    use: (uniforms?: Uniforms) => void;
}
/** What an effect draws with. */
export interface Kit {
    gl: WebGL2RenderingContext;
    picture: WindowPicture;
    /** Canvas pixels per CSS pixel. */
    ratio: number;
    /** One for each pair the effect asked for, in order. */
    shaders: Shader[];
    /** Covers the canvas with the shader in use. */
    cover: () => void;
    /** What draws sparks, or null when it can't. */
    sparks: () => Sparks | null;
}
export interface Playing extends Timing {
    /** The vertex and fragment shaders it needs. */
    shaders: (readonly [vertex: string, fragment: string])[];
    /** Runs once the window is pictured; what it returns draws the frame at `t`, 0–1, on a clear canvas. */
    start: (kit: Kit) => (t: number) => void;
}
export interface Shading extends Timing {
    /** The effect's GLSL: its own uniforms, and `vec4 effect(vec2 px)`. `HEAD` says what it can use. */
    glsl: string;
    /** Runs once, before the first frame, for what an effect takes from the picture itself. */
    ready?: (kit: Kit) => void;
    /** The effect's uniforms at `t`, 0–1. */
    draw: (t: number) => Uniforms;
    /** Sparks over it: the most there are, and how to fill the list with those at `t` (`SPARK` numbers each, in CSS
     *  pixels from the window's corner). Returns how many it filled in. */
    sparks?: {
        most: number;
        draw: (t: number, list: Float32Array) => number;
    };
}
/** Plays an effect on `node` in place of the live window; resolves false if another effect took over. */
export declare function played(node: HTMLElement, playing: Playing): Promise<boolean>;
/** Plays an effect that is one fragment shader, with sparks over it if it has any. */
export declare function shaded(node: HTMLElement, shading: Shading): Promise<boolean>;
export {};
