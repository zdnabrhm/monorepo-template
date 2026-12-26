# 0008: Raised button style

- **Date:** 2026-12-26
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0003: Customized UI design system](./0003-customized-ui-design-system.md), [0006: Nova component sizes](./0006-nova-component-sizes.md)

> **Status note (2026-12-26):** Extended to segmented toggles, tabs, and switches. See "Other controls" below.

## Context

Buttons were flat fills, and the `outline` button had only a thin border and a faint shadow. We wanted main actions to look raised, based on two reference designs, without changing the palette or control sizes from [0003](./0003-customized-ui-design-system.md) and [0006](./0006-nova-component-sizes.md).

## Decision

Add depth to buttons with shadow tokens in `globals.css`, with separate light and dark values.

- **Primary and destructive:** Use a white inner stroke that is brighter on top, a soft inner glow, and a drop shadow. Both variants share the same tokens.
- **Secondary actions:** Style the `outline` variant with a slight vertical gradient and a small shadow, because the app already uses it for these actions. The `secondary` variant stays flat.
- **States:** Hover changes the fill. Pressing removes the drop shadow and the glow.
- **Contrast:** Keep the glow away from the label. White on `primary` is 4.53:1 in light mode, so any glow behind the text drops it below 4.5:1. The 2px glow spread in the reference measured 4.31:1 on `xs` buttons. We use 1px, and a smaller blur for `xs` and `sm`.
- **Token syntax:** Use `shadow-(--button-shadow)`, not a named utility such as `shadow-button`. `cn` does not recognize a custom name as a shadow, so `shadow-none` would not remove it.
- **Other controls:** Raise only what people press or what moves. The selected item of a segmented toggle or of default tabs uses the same `--raised-*` tokens as the `outline` button. In dark mode it is lighter than its track, so it does not look sunken. Switch thumbs have a shadow like slider thumbs, and the track of a switch that is on has the inner stroke. Inputs, badges, progress bars, `line` tabs, and `ghost` buttons stay flat.

## Alternatives considered

- **Use the reference color, height, and corners:** Matches the design exactly, but the blue is almost the same as ours, and 30px buttons with 10px corners would not match our inputs.
- **Restyle `secondary` instead of `outline`:** Matches the name, but every secondary action in the app would need to change variant.
- **Keep `destructive` flat:** Changes less, but looks unfinished next to a raised Cancel button in dialogs.
- **Raise every filled control:** More uniform, but inputs and badges would look like buttons, and main actions would stand out less.

## Consequences

- **Positive:** Existing screens get the new style without changes.
- **Negative / Trade-offs:** Changes to the primary color, label size, or glow need a new contrast check, because light mode has little room above 4.5:1.
