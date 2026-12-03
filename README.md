# B2B / B2C marketplace — frontend

Next.js 16 (App Router) frontend for a marketplace that serves customers and businesses.

## Getting started

```bash
npm install
npm run dev     # http://localhost:6001
npm run build   # includes the type check
npm run build:rc  # same, with the .env.staging values
npm run lint
```

`/style-guide` shows every UI element rendered with the real design tokens.

## Where things are documented

- [`AGENTS.md`](AGENTS.md): all project rules, for every AI agent and developer. Edit rules here.
- [`CLAUDE.md`](CLAUDE.md): imports `AGENTS.md`, plus Claude Code notes.
- [`docs/design-rules.md`](docs/design-rules.md): design contract and review checklist.
- [PRD v1.2](docs/Hybrid_B2B_B2C_Global_Market_PRD_Final_v1_2.pdf): product requirements.
- [`styles/tokens.css`](styles/tokens.css): the only place visual values are defined.
- [`.claude/skills/design-system`](.claude/skills/design-system/SKILL.md): skill that enforces
  the design rules. Both Claude Code and opencode read this folder.
- [`.claude/skills/form`](.claude/skills/form/SKILL.md): how to build a form.
