import { defaultKeymap as e, history as t, historyKeymap as n } from "@codemirror/commands";
import { EditorState as r, Transaction as i } from "@codemirror/state";
import { Decoration as a, EditorView as o, ViewPlugin as s, keymap as c, placeholder as l } from "@codemirror/view";
import { useEffect as u, useRef as d } from "react";
import { i as f, n as p, r as m, t as h } from "./tokenize-zJKrmxGa.js";
import { jsx as g, jsxs as _ } from "react/jsx-runtime";
// src/components/syntax-editor/join.ts
function v(e, t, n) {
	let r = t.trim().replace(/^,\s*|,\s*$/g, "");
	return r ? `${e.trim() === "" ? "" : /,\s*$/.test(e) ? /\s$/.test(e) ? "" : " " : ", "}${r}${n.trim() !== "" && !/^\s*,/.test(n) ? ", " : ""}` : "";
}
// src/components/syntax-editor/SyntaxEditor.tsx
var y = 22, b = 20, x = o.theme({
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
	let t = h(e.doc.toString()).filter((e) => e.to > e.from).map((e) => a.mark({
		class: p(e),
		attributes: e.message ? { title: e.message } : void 0
	}).range(e.from, e.to));
	return a.set(t, !0);
}
var C = s.fromClass(class {
	decorations;
	constructor(e) {
		this.decorations = S(e.state);
	}
	update(e) {
		e.docChanged && (this.decorations = S(e.state));
	}
}, { decorations: (e) => e.decorations });
function w({ value: a, onChange: s, label: p, placeholder: h, minRows: S = 3, onSubmit: w, editorRef: T, extensions: E, className: D, style: O, ...k }) {
	let A = d(null), j = d(null), M = d(null), N = d(s), P = d(w), F = d(!1);
	return N.current = s, P.current = w, u(() => {
		if (!j.current) return;
		let i = new o({
			parent: j.current,
			state: r.create({
				doc: a,
				extensions: [
					t(),
					c.of([
						{
							key: "Mod-Enter",
							run: () => (P.current?.(), !0)
						},
						...e,
						...n
					]),
					o.lineWrapping,
					o.contentAttributes.of({
						"aria-label": p,
						"aria-multiline": "true",
						spellcheck: "false"
					}),
					l(h ?? ""),
					C,
					x,
					...E ?? [],
					o.updateListener.of((e) => {
						e.docChanged && !F.current && N.current(e.state.doc.toString());
					})
				]
			})
		});
		return M.current = i, T && (T.current = {
			insert: (e) => {
				let { from: t, to: n } = i.state.selection.main, r = i.state.doc.toString(), a = v(r.slice(0, t), e, r.slice(n));
				i.dispatch({
					changes: {
						from: t,
						to: n,
						insert: a
					},
					selection: { anchor: t + a.length }
				}), i.focus();
			},
			focus: () => i.focus()
		}), () => {
			i.destroy(), M.current = null, T && (T.current = null);
		};
	}, []), u(() => {
		let e = M.current;
		if (!e) return;
		let t = e.state.doc.toString();
		if (t !== a) {
			F.current = !0;
			try {
				e.dispatch({
					changes: {
						from: 0,
						to: t.length,
						insert: a
					},
					annotations: i.addToHistory.of(!1)
				});
			} finally {
				F.current = !1;
			}
		}
	}, [a]), /* @__PURE__ */ _("div", {
		ref: A,
		className: f("iro-syntax-editor", D),
		style: {
			minHeight: `${S * y + b}px`,
			...O
		},
		...k,
		children: [/* @__PURE__ */ g("div", {
			ref: j,
			className: "iro-syntax-editor-host"
		}), /* @__PURE__ */ g(m, {
			target: A,
			label: `Resize ${p.toLowerCase()}`,
			fitSize: () => ({ height: (M.current?.contentHeight ?? 0) + 2 })
		})]
	});
}
export { w as SyntaxEditor };
