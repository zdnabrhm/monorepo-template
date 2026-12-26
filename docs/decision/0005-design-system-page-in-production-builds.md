# 0005: Design system page in production builds

- **Date:** 2026-12-26
- **Status:** Accepted
- **Supersedes:** None
- **Superseded by:** None
- **Related:** [0003: Customized UI design system](./0003-customized-ui-design-system.md), [0004: Run E2E against a production web build](./0004-e2e-against-production-build.md)

## Context

[0003](./0003-customized-ui-design-system.md) limited `/design-system` to development. With `pnpm start`, the page returned "not found", although its code was still included in the build.

The hover, focus, and pressed examples also depended on the `<style>` tags that Vite adds in development. Production builds load CSS from a file instead, so removing the route check alone would leave those examples unstyled.

## Decision

Serve `/design-system` in every environment, without sign-in.

- **State examples:** Update selectors through `document.styleSheets`, which works for both development styles and built CSS files.
- **Testing:** Check in E2E that the page opens signed out and that a hover example looks different from the default.

## Alternatives considered

- **Keep the page in development only:** Keeps an internal page away from users, but the built app cannot show it.
- **Require sign-in:** Hides the page from visitors, but adds an account and a running API to a page that needs neither.
- **Enable it with an environment variable:** Lets each deployment choose, but adds configuration that nothing needs yet.

## Consequences

- **Positive:** The page works with `pnpm start` and on deployed builds, and shows components with the CSS that ships.
- **Negative / Trade-offs:** Anyone with the URL can open the page, so it must not contain private data. Stylesheets must come from the same origin as the app, because browsers block reading rules from other origins.
