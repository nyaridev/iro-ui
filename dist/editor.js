import { i as e, n as t, r as n, t as r } from "./tokenize-zJKrmxGa.js";
import { useEffect as i, useRef as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { defaultKeymap as c, history as l, historyKeymap as u } from "@codemirror/commands";
import { EditorState as d, Transaction as f } from "@codemirror/state";
import { Decoration as p, EditorView as m, ViewPlugin as h, keymap as g, placeholder as _ } from "@codemirror/view";
// src/components/syntax-editor/join.ts
function v(e, t, n) {
	let r = t.trim().replace(/^,\s*|,\s*$/g, "");
	return r ? `${e.trim() === "" ? "" : /,\s*$/.test(e) ? /\s$/.test(e) ? "" : " " : ", "}${r}${n.trim() !== "" && !/^\s*,/.test(n) ? ", " : ""}` : "";
}
// src/components/syntax-editor/SyntaxEditor.tsx
var y = 22, b = 20, x = m.theme({
	"&": {
		color: "var(--iro-fg)",
		backgroundColor: "transparent",
		height: "100%",
		fontSize: "var(--iro-syntax-editor-size)"
	},
	"&.cm-focused": { outline: "none" },
	".cm-scroller": {
		fontFamily: "var(--iro-font-ui)",
		lineHeight: "1.65",
		overflow: "auto"
	},
	".cm-content": {
		padding: "calc(var(--iro-space-1) * 2.5) 0",
		caretColor: "var(--iro-accent-ink)"
	},
	".cm-line": { padding: "0 calc(var(--iro-space-1) * 3)" },
	".cm-cursor, .cm-dropCursor": {
		borderLeftColor: "var(--iro-accent-ink)",
		borderLeftWidth: "2px"
	},
	"&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground": { backgroundColor: "var(--iro-selection)" },
	".cm-placeholder": { color: "var(--iro-fg-4)" }
});
function S(e) {
	let n = r(e.doc.toString()).filter((e) => e.to > e.from).map((e) => p.mark({
		class: t(e),
		attributes: e.message ? { title: e.message } : void 0
	}).range(e.from, e.to));
	return p.set(n, !0);
}
var C = h.fromClass(class {
	decorations;
	constructor(e) {
		this.decorations = S(e.state);
	}
	update(e) {
		e.docChanged && (this.decorations = S(e.state));
	}
}, { decorations: (e) => e.decorations });
function w({ value: t, onChange: r, label: p, placeholder: h, minRows: S = 3, onSubmit: w, editorRef: T, extensions: E, className: D, style: O, ...k }) {
	let A = a(null), j = a(null), M = a(null), N = a(r), P = a(w), F = a(!1);
	return N.current = r, P.current = w, i(() => {
		if (!j.current) return;
		let e = new m({
			parent: j.current,
			state: d.create({
				doc: t,
				extensions: [
					l(),
					g.of([
						{
							key: "Mod-Enter",
							run: () => (P.current?.(), !0)
						},
						...c,
						...u
					]),
					m.lineWrapping,
					m.contentAttributes.of({
						"aria-label": p,
						"aria-multiline": "true",
						spellcheck: "false"
					}),
					_(h ?? ""),
					C,
					x,
					...E ?? [],
					m.updateListener.of((e) => {
						e.docChanged && !F.current && N.current(e.state.doc.toString());
					})
				]
			})
		});
		return M.current = e, T && (T.current = {
			insert: (t) => {
				let { from: n, to: r } = e.state.selection.main, i = e.state.doc.toString(), a = v(i.slice(0, n), t, i.slice(r));
				e.dispatch({
					changes: {
						from: n,
						to: r,
						insert: a
					},
					selection: { anchor: n + a.length }
				}), e.focus();
			},
			focus: () => e.focus()
		}), () => {
			e.destroy(), M.current = null, T && (T.current = null);
		};
	}, []), i(() => {
		let e = M.current;
		if (!e) return;
		let n = e.state.doc.toString();
		if (n !== t) {
			F.current = !0;
			try {
				e.dispatch({
					changes: {
						from: 0,
						to: n.length,
						insert: t
					},
					annotations: f.addToHistory.of(!1)
				});
			} finally {
				F.current = !1;
			}
		}
	}, [t]), /* @__PURE__ */ s("div", {
		ref: A,
		className: e("iro-syntax-editor", D),
		style: {
			minHeight: `${S * y + b}px`,
			...O
		},
		...k,
		children: [/* @__PURE__ */ o("div", {
			ref: j,
			className: "iro-syntax-editor-host"
		}), /* @__PURE__ */ o(n, {
			target: A,
			label: `Resize ${p.toLowerCase()}`,
			fitSize: () => ({ height: (M.current?.contentHeight ?? 0) + 2 })
		})]
	});
}
export { w as SyntaxEditor };
