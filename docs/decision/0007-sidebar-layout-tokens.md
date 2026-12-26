# 0007: Sidebar layout tokens

- **Date:** 2026-12-26
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0003: Customized UI design system](./0003-customized-ui-design-system.md), [0006: Nova component sizes](./0006-nova-component-sizes.md)

## Context

The sidebar used the fixed sizes from shadcn/ui. The logo and avatar were centered 32px from the left edge, but navigation icons were centered at 24px. The 64px sidebar header did not line up with the 46px top bar. When the sidebar collapsed, the logo and avatar moved left by 8px, and the navigation rows moved up by 16px.

## Decision

Calculate the sidebar layout from five values in the `sidebar-tokens` utility in `globals.css`: padding, icon size, gap, row height, and corner radius.

- **Alignment:** Logo, navigation icons, and avatar share one center line, 24px from the left edge. Labels start at 40px. Trailing icons mirror the center line on the right.
- **Heights:** The sidebar header, sidebar footer, and top bar are 48px. Borders sit outside these sizes, so they do not shift the content.
- **Rows:** The logo and user rows use the standard row size with a 16px mark. The `lg` menu button size is removed. The user row shows only the name, and the email is in the user menu.
- **Avatar:** Without a photo, the user row shows an icon, because initials at this size would be smaller than our 12px minimum.
- **Collapse:** Only the width changes, over 200ms. Labels fade in 150ms. Icons and rows stay in place.
- **Touch:** Rows are 44px high, but the horizontal layout and the 48px bars do not change.
- **Toggle:** The collapse button stays in the top bar, because phones need it there.

## Alternatives considered

- **Keep the two-line user row:** Shows the email at all times, but its larger avatar breaks the alignment.
- **Move the toggle into the sidebar header:** Puts it next to what it controls, but hides the logo when collapsed and still needs a second button on phones.
- **Use 44px as the base row height on touch screens:** Needs no separate height, but makes the top bar 60px high.

## Consequences

- **Positive:** Changing the row height keeps everything aligned, and collapsing does not move the icons.
- **Negative / Trade-offs:** The sidebar differs further from shadcn/ui, so updates need a more careful merge.
