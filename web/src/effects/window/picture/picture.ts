// A window's picture (ADR-0022): the live element, with its shadow around it, painted to a canvas that a shader can
// bend, burn and break. It's redrawn from plain boxes that carry each element's computed style, inside an SVG image,
// so it looks the same whatever stylesheet, tag or framework made it. A page that can't be pictured gives null.

// ── Dependencies ──────────────────────────
import { repaint } from "../../backdrop/shader";
import { dataUrl, familyOf, fontRules } from "./fonts";
import { INHERITED, OWN, SHAPES } from "./properties";

// ── Constants ─────────────────────────────
const XHTML = "http://www.w3.org/1999/xhtml";
/** The most a shadow around the window is given room for, in CSS pixels. */
const MOST_MARGIN = 120;
/** The longest a picture may take, in ms: after that the window fades instead of keeping its user waiting. */
const PATIENCE = 1200;

// ── Types ─────────────────────────────────
export interface WindowPicture {
  canvas: HTMLCanvasElement;
  /** Where the window starts in it, in CSS pixels: past its shadow, and on the same part of a pixel as on screen. */
  left: number;
  top: number;
  /** The window's layout size, in CSS pixels. */
  width: number;
  height: number;
}

interface Drawing {
  /** Font family → the characters set in it. */
  fonts: Map<string, Set<number>>;
  /** Files still to be read: what stands for each in the markup, and its data. */
  files: Map<string, Promise<string>>;
}

// ── State ─────────────────────────────────
let initial: Map<string, string> | null = null;

// ── Private helpers ───────────────────────
// XML has no other control characters, even escaped.
// biome-ignore lint/suspicious/noControlCharactersInRegex: they are what's being taken out.
const CONTROL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g;
const safe = (text: string) =>
  text.replace(CONTROL, "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

/** What each property is on an element no stylesheet touches. */
function initials(): Map<string, string> {
  if (initial) return initial;
  const probe = document.createElement("div");
  probe.style.all = "initial";
  document.body.appendChild(probe);
  const style = getComputedStyle(probe);
  initial = new Map([...INHERITED, ...OWN].map((name) => [name, style.getPropertyValue(name)]));
  probe.remove();
  return initial;
}

/** A name standing for the file at `url` until it's read. */
function file(url: string, drawing: Drawing): string {
  const name = `iro-file-${[...url].reduce((sum, letter) => (Math.imul(sum, 31) + letter.charCodeAt(0)) >>> 0, 7)}-`;
  if (!drawing.files.has(name))
    drawing.files.set(
      name,
      dataUrl(url).catch(() => "data:,"),
    );
  return name;
}

const withFiles = (value: string, drawing: Drawing) =>
  value.replace(/url\("(?!data:|#)([^"]+)"\)/g, (_, url: string) => `url("${file(url, drawing)}")`);

/** `element`'s look as inline CSS: what it passes down where it differs from `parent`'s, its own where it's set. */
function styleOf(style: CSSStyleDeclaration, parent: CSSStyleDeclaration | null, drawing: Drawing): string {
  const unset = initials();
  let css = "";
  for (const name of INHERITED) {
    const value = style.getPropertyValue(name);
    if (value !== (parent ? parent.getPropertyValue(name) : unset.get(name))) css += `${name}:${value};`;
  }
  for (const name of OWN) {
    const value = style.getPropertyValue(name);
    if (value === unset.get(name)) continue;
    css += `${name}:${value.includes("url(") ? withFiles(value, drawing) : value};`;
  }
  return css;
}

/** Notes which characters `text` sets in each of its families. */
function count(text: string, style: CSSStyleDeclaration, drawing: Drawing) {
  for (const family of style.fontFamily.split(",").map(familyOf)) {
    let characters = drawing.fonts.get(family);
    if (!characters) {
      characters = new Set();
      drawing.fonts.set(family, characters);
    }
    for (const letter of text) {
      characters.add(letter.codePointAt(0) ?? 0);
      characters.add((letter.toUpperCase().codePointAt(0) ?? 0) as number);
    }
  }
}

const tag = (css: string, inside: string) => `<div style="${safe(css)}">${inside}</div>`;

function words(text: string, style: CSSStyleDeclaration, drawing: Drawing): string {
  count(text, style, drawing);
  return safe(text);
}

/** A `::before` or `::after` as a box of its own. */
function pseudo(element: Element, name: "::before" | "::after", parent: CSSStyleDeclaration, drawing: Drawing): string {
  const style = getComputedStyle(element, name);
  const { content } = style;
  if (content === "none" || content === "normal" || style.display === "none") return "";
  const text = /^"((?:[^"\\]|\\.)*)"/.exec(content)?.[1].replace(/\\(.)/g, "$1") ?? "";
  return tag(styleOf(style, parent, drawing), words(text, style, drawing));
}

/** The text a field shows, set where the browser sets it. */
function field(
  element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
  style: CSSStyleDeclaration,
  drawing: Drawing,
): string {
  if (element instanceof HTMLSelectElement) return words(element.selectedOptions[0]?.label ?? "", style, drawing);
  const secret = element instanceof HTMLInputElement && element.type === "password";
  const value = secret ? "•".repeat(element.value.length) : element.value;
  if (value) return words(value, style, drawing);
  const hint = getComputedStyle(element, "::placeholder");
  return `<span style="${safe(`color:${hint.color};-webkit-text-fill-color:${hint.color};opacity:${hint.opacity}`)}">${words(element.placeholder, style, drawing)}</span>`;
}

/** What a canvas, picture or video shows now, as an image that fills its box. */
function still(source: HTMLCanvasElement | HTMLImageElement | HTMLVideoElement, drawing: Drawing): string {
  try {
    if (source instanceof HTMLImageElement) {
      const url = source.currentSrc || source.src;
      return url && (url.startsWith("data:") ? url : file(url, drawing));
    }
    if (source instanceof HTMLCanvasElement) {
      // A shader's canvas is only readable right after it's drawn.
      repaint(source);
      return source.toDataURL();
    }
    const canvas = document.createElement("canvas");
    canvas.width = source.videoWidth;
    canvas.height = source.videoHeight;
    canvas.getContext("2d")?.drawImage(source, 0, 0);
    return canvas.toDataURL();
  } catch {
    // Another origin's pixels can't be read: its place stays empty.
    return "";
  }
}

/** An inline SVG with every shape's computed paint on it. */
function shapes(svg: SVGSVGElement): string {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  const copies = copy.querySelectorAll<SVGElement>("*");
  svg.querySelectorAll("*").forEach((shape, i) => {
    const style = getComputedStyle(shape);
    const css = SHAPES.map((name) => `${name}:${style.getPropertyValue(name)}`).join(";");
    copies[i].setAttribute("style", css);
  });
  copy.removeAttribute("class");
  return new XMLSerializer().serializeToString(copy);
}

function draw(element: Element, parent: CSSStyleDeclaration | null, drawing: Drawing, extra = ""): string {
  const style = getComputedStyle(element);
  if (style.display === "none") return "";
  let css = styleOf(style, parent, drawing);
  if (element instanceof SVGSVGElement) {
    const paint = ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"];
    const own = paint.map((name) => `${name}:${style.getPropertyValue(name)};`).join("");
    const markup = shapes(element);
    return markup.replace(
      /^<svg([^>]*?)(?:\sstyle="[^"]*")?([^>]*)>/,
      (_, a, b) => `<svg${a}${b} style="${safe(css + own + extra)}">`,
    );
  }
  // Lists scroll by moving what's in them: a still picture has no scroll position.
  let moved = "";
  if (element instanceof HTMLElement) {
    if (element.scrollTop || element.scrollLeft) moved = `translate:${-element.scrollLeft}px ${-element.scrollTop}px;`;
    const { borderLeftWidth, borderRightWidth, paddingRight, overflowY } = style;
    const bar = element.offsetWidth - element.clientWidth - parseFloat(borderLeftWidth) - parseFloat(borderRightWidth);
    if (/auto|scroll/.test(overflowY)) {
      if (bar > 0 && style.boxSizing === "border-box") css += `padding-right:${parseFloat(paddingRight) + bar}px;`;
      css += "overflow:hidden;";
    }
  }
  if (style.position === "sticky") css += "position:relative;inset:auto;";
  css += extra;

  if (element instanceof HTMLBRElement) return "<br/>";
  if (
    element instanceof HTMLCanvasElement ||
    element instanceof HTMLImageElement ||
    element instanceof HTMLVideoElement
  ) {
    const source = still(element, drawing);
    return source ? `<img alt="" src="${safe(source)}" style="${safe(css)}"/>` : tag(css, "");
  }
  if (element instanceof HTMLTextAreaElement)
    return tag(`${css}white-space:pre-wrap;`, `<div style="${moved}">${field(element, style, drawing)}</div>`);
  if (element instanceof HTMLInputElement || element instanceof HTMLSelectElement) {
    const flat = style.display.startsWith("inline") ? "inline-flex" : "flex";
    return tag(
      `${css}display:${flat};align-items:center;white-space:pre;overflow:hidden;`,
      field(element, style, drawing),
    );
  }

  let inside = pseudo(element, "::before", style, drawing);
  for (const child of (element.shadowRoot ?? element).childNodes) {
    if (child instanceof Text) inside += words(child.data, style, drawing);
    else if (child instanceof Element) inside += draw(child, style, drawing, moved);
  }
  inside += pseudo(element, "::after", style, drawing);
  return tag(css, inside);
}

/** How far `style`'s shadows reach out of its box. */
function reach(style: CSSStyleDeclaration): number {
  // Computed shadows are "color x y blur spread" with the color first; its own commas and numbers are in brackets.
  const shadows = style.boxShadow.replace(/[\w-]+\([^)]*\)/g, "").split(",");
  const far = shadows.map((shadow) => {
    if (shadow.includes("inset")) return 0;
    const [x = 0, y = 0, blur = 0, spread = 0] = (shadow.match(/-?[\d.]+(?=px)/g) ?? []).map(Number);
    return Math.max(Math.abs(x), Math.abs(y)) + blur + spread;
  });
  return Math.min(MOST_MARGIN, Math.ceil(Math.max(0, ...far)) + 2);
}

async function paint(node: HTMLElement, ratio: number): Promise<WindowPicture | null> {
  const style = getComputedStyle(node);
  const margin = reach(style);
  const box = node.getBoundingClientRect();
  const inset = (at: number) => at - Math.floor((at - margin) * ratio) / ratio;
  const [left, top] = [inset(box.left), inset(box.top)];
  const { offsetWidth: width, offsetHeight: height } = node;
  const drawing: Drawing = { fonts: new Map(), files: new Map() };
  // The window itself as it stands when no effect plays: in the corner, straight and solid.
  const place =
    `position:absolute;inset:auto;left:${left}px;top:${top}px;margin:0;box-sizing:border-box;width:${width}px;height:${height}px;` +
    "min-width:0;min-height:0;max-width:none;max-height:none;" +
    "transform:none;translate:none;rotate:none;scale:none;opacity:1;clip-path:none;filter:none;mask:none;visibility:visible;";
  let markup = draw(node, null, drawing, place);
  const [rules, ...files] = await Promise.all([
    fontRules(drawing.fonts),
    ...[...drawing.files].map(async ([name, data]) => [name, await data] as const),
  ]);
  for (const [name, data] of files) markup = markup.replaceAll(name, data);

  const [across, down] = [width + left + margin, height + top + margin];
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(across * ratio);
  canvas.height = Math.ceil(down * ratio);
  const image = new Image();
  image.width = canvas.width;
  image.height = canvas.height;
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width / ratio} ${canvas.height / ratio}">` +
      `<foreignObject width="100%" height="100%"><body xmlns="${XHTML}" style="margin:0"><style>${safe(rules).replaceAll("&quot;", '"')}</style>${markup}</body></foreignObject></svg>`,
  )}`;
  await image.decode();
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  if (!pen) return null;
  pen.drawImage(image, 0, 0);
  // Safari hands the image over before the fonts and pictures inside it are ready.
  if (/^((?!chrome|android).)*safari/i.test(navigator.userAgent)) {
    await new Promise((resolve) => setTimeout(resolve, 60));
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.drawImage(image, 0, 0);
  }
  // Reading throws when the browser holds the picture back.
  pen.getImageData(0, 0, 1, 1);
  return { canvas, left, top, width, height };
}

// ── Public API ────────────────────────────
/** A picture of `node` at `ratio` canvas pixels per CSS pixel, without any effect that's on it, or null when the
 *  browser can't make one. */
export function pictureOf(node: HTMLElement, ratio: number): Promise<WindowPicture | null> {
  const late = new Promise<null>((resolve) => setTimeout(() => resolve(null), PATIENCE));
  return Promise.race([paint(node, ratio).catch(() => null), late]);
}
