# Contributing

## Development
1. Install dependencies: `bun install`
2. Copy env template: `cp .env.example .env`
3. Run in watch mode: `bun run dev`

## Quality gate
Before opening a PR run:

```bash
bun run check
```

This runs lint, typecheck and build to keep CI green.

## Commit style
Use conventional commits, e.g.:
- `feat(bot): add forum auto-tagging`
- `fix(events): avoid duplicate handlers`
- `chore(ci): tighten quality checks`
