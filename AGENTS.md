<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project-specific context

- Read `README.md` for the current project status and common commands.
- Read `docs/ARCHITECTURE.md` before adding modules or deciding where code belongs.
- Read `docs/DEPLOYMENT.md` before changing Docker, Jenkins or Kubernetes files.
- The implemented source layers are currently `src/app` and `src/shared`; `src/views`, `src/widgets`, `src/features` and `src/entities` are reserved but empty.
- Routes `/sign-in`, `/sign-up` and `/profile` are placeholders. Do not describe authentication, profile data or API integration as implemented.
- There is no test runner yet. Use `pnpm check` and `pnpm build` for the currently available verification.
- Preserve the managed Next.js blocks above; `next dev` owns their contents.
