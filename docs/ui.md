# UI shell

Every page is wrapped by [`app/layout.tsx`](../app/layout.tsx), which renders the site header above the page content.

## Header and menu

[`components/layout/site-header.tsx`](../components/layout/site-header.tsx) shows the site name (linking home) and a menu.

The menu ([`site-menu.tsx`](../components/layout/site-menu.tsx)) lists the links in `navigation` from [`lib/site.ts`](../lib/site.ts). Add a page to the menu by adding it there. The menu closes on navigation, outside clicks, and Escape.
