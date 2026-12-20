# Foraged finds

Signed-in users record foraged items and see their own list. Items are private to the user who created them.

## Fields

| Field | Required | Notes |
|---|---|---|
| Name | Yes | Common name, up to 200 characters |
| Genus | No | Up to 100 characters |
| Species | No | Ordered list of up to 20 names, each up to 100 characters. Blank rows are ignored. |
| Timing | No | Any set of months when the item can be foraged |
| Notes | No | Free text, up to 5,000 characters |

Values are trimmed. Storage is described in [database.md](database.md#tables).

## Pages

| Route | Purpose |
|---|---|
| `/items` | The user's finds, newest first, with an **Add a find** link. Shows a sign-in link when signed out. |
| `/items/new` | Form to add a find. Redirects to `/account` when signed out. |

## Code layout

Following [architecture.md](architecture.md):

| File | Purpose |
|---|---|
| [`lib/foraging/types.ts`](../lib/foraging/types.ts) | Item, input, and error types |
| [`lib/foraging/months.ts`](../lib/foraging/months.ts) | Month names and formatting |
| [`lib/foraging/validation.ts`](../lib/foraging/validation.ts) | Parses and validates form data; limits live here |
| [`lib/foraging/repository.ts`](../lib/foraging/repository.ts) | Saves and lists items in the database |
| [`app/items/new/actions.ts`](../app/items/new/actions.ts) | Server action: checks sign-in, validates, saves, and redirects |
| [`components/foraging/`](../components/foraging) | Form, species list input, month picker, and item list |

When validation fails, the form shows field errors and keeps what the user entered.
