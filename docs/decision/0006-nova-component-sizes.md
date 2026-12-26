# 0006: Nova component sizes

- **Date:** 2026-12-26
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0003: Customized UI design system](./0003-customized-ui-design-system.md), [0007: Sidebar layout tokens](./0007-sidebar-layout-tokens.md), [0008: Raised button style](./0008-raised-button-style.md)

## Context

[0003](./0003-customized-ui-design-system.md) used custom sizes: 30px controls with 13px text, and 44px controls on touch screens. On touch screens, `default` and `lg` buttons became the same height while `xs` and `sm` stayed small, so the sizes looked inconsistent. Dialogs and menus kept the wider spacing of the shadcn/ui Vega style, which did not match the compact controls.

## Decision

Use the sizes of the shadcn/ui Nova style (`ui-sdk-nova`) in `packages/ui`. This replaces the type and density choices in 0003. Colors, focus styles, shadows, and motion do not change.

- **Controls:** Buttons are 24, 28, 32, and 36px high. Inputs, selects, tabs, and sidebar rows are 32px.
- **Text:** Use `text-sm` (14px) for controls and navigation, and remove `text-2sm`. Small buttons and toggles use 12.8px.
- **Spacing:** Dialogs use 16px padding, popovers use 10px, and menu items use 6px by 4px.
- **Corners:** Use `rounded-lg` for controls. `--radius` stays at `0.5rem`, so they are 8px instead of the 10px in stock Nova.
- **Touch:** Keep the visible control size the same. Buttons, selects, tabs, toggles, checkboxes, radios, and switches keep an invisible 44px hit area. Text fields stay at 32px. Sidebar rows grow to 44px, because they are tapped often and sit too close together for invisible hit areas.
- **Tables:** Use Nova's 40px header and 8px cell padding. Task rows stay at 40px, or 44px on touch screens so that the hit areas of their checkboxes do not overlap.
- **Not adopted:** Nova's tinted footer bars in dialogs and cards, and its shadow and disabled styles, because they are not sizes.

## Alternatives considered

- **Reinstall every component from Nova:** Matches the source exactly, but removes the changes from 0003.
- **Keep 44px controls on touch screens:** Easier to tap, but keeps the inconsistent sizes.
- **Keep `text-2sm` with Nova heights:** Fits more text, but differs from every new component added from Nova.

## Consequences

- **Positive:** Control sizes are consistent across mouse and touch, apart from sidebar and task rows, and new components from shadcn/ui match without resizing.
- **Negative / Trade-offs:** Text fields are harder to tap than 44px controls. Labels are slightly wider than before.
