# Agent instructions

Read [docs/README.md](docs/README.md) to find the right document before changing code or docs.

## Rules

1. **Keep rendering and business logic separate.** `app/` holds routing and rendering only; logic, data access, and integrations live in `lib/`. See [docs/architecture.md](docs/architecture.md).
2. **One concern per module.** Prefer small, focused files over large multi-purpose ones.
3. **Keep docs organized and focused.** No mega-files; link between docs instead of duplicating content. See [docs/documentation.md](docs/documentation.md).
4. **Update docs with code.** When behavior, structure, configuration, or commands change, update the one doc that owns that topic.
5. **Validate changes** with the commands in [docs/development.md](docs/development.md#validation).
