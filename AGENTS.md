# Agent instructions

Read [docs/README.md](docs/README.md) to find the right document before changing code or docs.

## Rules

1. **Keep rendering and business logic separate.** `app/` holds routing and rendering only; logic, data access, and integrations live in `lib/`. See [docs/architecture.md](docs/architecture.md).
2. **One concern per module.** Prefer small, focused files over large multi-purpose ones.
3. **Keep docs organized and focused.** No mega-files; link between docs instead of duplicating content. See [docs/documentation.md](docs/documentation.md).
4. **Update docs with code.** When behavior, structure, configuration, or commands change, update the one doc that owns that topic.
5. **Validate changes** with the commands in [docs/development.md](docs/development.md#validation).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
