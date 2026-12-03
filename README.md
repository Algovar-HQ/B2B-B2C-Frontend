# B2B / B2C marketplace — frontend

Next.js 16 (App Router) frontend for a marketplace that serves customers and businesses.

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # http://localhost:6001
npm run build     # includes the type check
npm run build:rc  # same, with the .env.staging values
npm run lint
npm run verify    # lint, type check and build
```

- `/components` shows the design tokens and every UI element, in light and dark.
- `/structure` shows the project architecture.

## Where things are documented

- [`AGENTS.md`](AGENTS.md): all project rules, for every AI agent and developer. Edit rules here.
- [`CLAUDE.md`](CLAUDE.md): imports `AGENTS.md`, plus Claude Code notes.
- [`docs/architecture.md`](docs/architecture.md): folders, server and client rules, state.
- [`docs/adding-features.md`](docs/adding-features.md): where each file of a new feature goes.
- [`docs/design-rules.md`](docs/design-rules.md): design contract and review checklist.
- [`docs/tokens-reference.md`](docs/tokens-reference.md): every token and its utility class.
- [PRD v1.2](docs/Hybrid_B2B_B2C_Global_Market_PRD_Final_v1_2.pdf): product requirements.
- [`src/styles/tokens.css`](src/styles/tokens.css): the only place visual values are defined.
- [`.claude/skills/design-system`](.claude/skills/design-system/SKILL.md): skill that enforces
  the design rules. Claude Code and opencode read this folder, other agents through `.agents/skills`.
- [`.claude/skills/form`](.claude/skills/form/SKILL.md): how to build a form.
