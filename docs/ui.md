# UI shell

Every page is wrapped by [`app/layout.tsx`](../app/layout.tsx), which renders the site header above the page content.

## Header and menu

[`components/layout/site-header.tsx`](../components/layout/site-header.tsx) shows the site name (linking home), the [theme toggle](#light-and-dark-mode), and a menu.

The menu ([`site-menu.tsx`](../components/layout/site-menu.tsx)) lists the links in `navigation` from [`lib/site.ts`](../lib/site.ts). Add a page to the menu by adding it there. The menu closes on navigation, outside clicks, and Escape.

## Light and dark mode

Colors are CSS variables in [`app/globals.css`](../app/globals.css), defined with `light-dark()` so each has a light and a dark value.

- With no saved choice, the theme follows the operating system setting.
- The toggle ([`theme-toggle.tsx`](../components/layout/theme-toggle.tsx)) switches to the opposite of the current theme and saves the choice in the `theme` cookie for a year.
- The layout reads the cookie with `getThemePreference()` ([`lib/theme/server.ts`](../lib/theme/server.ts)) and sets `data-theme` on `<html>`, so saved choices render without a flash.

Use the color variables instead of fixed colors in new styles so both themes work.
