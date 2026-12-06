//! The look every text control shares (TextField, TextArea, NumberField): fill, edge and corners, the edge under the
//! pointer, the focus ring, invalid and valid edges, the disabled fade, and the colors and name given to the editor.

// ── Dependencies ──────────────────────────
use gpui_kit::base::input::{InputAccessibility, InputBaseState, InputEditorStyle, InputModeKind};
use gpui_kit::prelude::*;
use gpui_kit::{App, Entity, Focusable, Hsla, Role, SharedString, Window};

use crate::tokens::Tokens;

// ── Types ─────────────────────────────────
/// The states a field's box shows.
#[derive(Clone, Copy, Default)]
pub(crate) struct FieldState {
    pub(crate) focused: bool,
    pub(crate) invalid: bool,
    pub(crate) valid: bool,
    pub(crate) disabled: bool,
    /// Fills with `input-hover` under the pointer, as text fields do; a number field only lightens its edge.
    pub(crate) fill_on_hover: bool,
}

// ── Public API ────────────────────────────
/// Whether the editor in `state` has focus: the web's `:focus-within`, from the pointer or the keyboard alike.
pub(crate) fn editor_focused<M: InputModeKind>(
    state: &Entity<InputBaseState<M>>,
    window: &Window,
    cx: &App,
) -> bool {
    state.read(cx).focus_handle(cx).is_focused(window)
}

/// Gives the editor the field's colors, its role and name (none when a frame around it has them) and the component's
/// `disabled`, every frame: the component is the one source of these, as the web input's props are.
pub(crate) fn project<M: InputModeKind>(
    state: &Entity<InputBaseState<M>>,
    role: Option<Role>,
    name: Option<SharedString>,
    disabled: bool,
    t: &Tokens,
    cx: &mut App,
) {
    let ink = if disabled { t.input_disabled_ink } else { t.fg };
    let style = InputEditorStyle {
        foreground: ink,
        muted_foreground: t.fg_4,
        background: if disabled { t.input_disabled } else { t.field },
        border: t.edge,
        selection: t.selection,
        caret: ink,
        ..InputEditorStyle::default()
    };
    state.update(cx, |state, cx| {
        state.set_editor_style(style);
        if role.is_some() {
            state.set_accessibility(InputAccessibility::new(role).with_label(name));
        }
        // Notifies only when it changes.
        state.set_disabled(disabled, cx);
    });
}

/// The field's fill, edge, ring and fade on `element`, a box `radius` round.
pub(crate) fn field_box<E: Styled + InteractiveElement + IntoElement>(
    element: E,
    state: FieldState,
    radius: gpui_kit::Pixels,
    t: &Tokens,
) -> E {
    let FieldState {
        focused,
        invalid,
        valid,
        disabled,
        fill_on_hover,
    } = state;
    let valid = valid && !invalid;
    let (edge, ring): (Hsla, _) = match (invalid, valid, focused) {
        (true, _, true) => (t.danger, Some(t.field_invalid_ring.clone())),
        (true, _, false) => (t.field_invalid_edge, None),
        (_, true, true) => (t.success, Some(t.field_valid_ring.clone())),
        (_, true, false) => (t.field_valid_edge, None),
        (_, _, true) => (t.field_focus_edge, Some(t.field_focus_ring.clone())),
        _ => (t.edge, None),
    };
    // Only a resting edge lightens under the pointer: focus, invalid and valid come later in the CSS and win.
    let plain = !focused && !invalid && !valid;
    let (hover_bg, hover_edge) = (t.input_hover, t.edge_hover);
    let element = element.border_1().rounded(radius);
    if disabled {
        return element
            .bg(t.input_disabled)
            .border_color(t.line)
            .text_color(t.input_disabled_ink)
            .opacity(t.disabled_opacity);
    }
    element
        .bg(t.field)
        .border_color(edge)
        .text_color(t.fg)
        .when_some(ring, |element, ring| element.shadow(ring))
        .hover(move |style| {
            let style = if fill_on_hover {
                style.bg(hover_bg)
            } else {
                style
            };
            if plain {
                style.border_color(hover_edge)
            } else {
                style
            }
        })
}
