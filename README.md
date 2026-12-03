# B2B / B2C marketplace — frontend

Next.js 16 (App Router) frontend for a marketplace that serves customers and businesses.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # includes the type check
npm run build:rc  # same, with the .env.staging values
npm run lint
```

`/style-guide` shows every UI element rendered with the real design tokens.

## Where things are documented

- [`AGENTS.md`](AGENTS.md): project structure and design rules, for every AI agent.
- [`CLAUDE.md`](CLAUDE.md): working agreement, component index, data, API and form rules.
- [`docs/design-rules.md`](docs/design-rules.md): design contract and review checklist.
- [`styles/tokens.css`](styles/tokens.css): the only place visual values are defined.
- [`.claude/skills/design-system`](.claude/skills/design-system/SKILL.md): skill that enforces
  the design rules. Both Claude Code and opencode read this folder.
