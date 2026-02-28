# discord-helper (Askbot)

Discord forum assistant that helps with question triage and answer generation using AI.

## What it does

- Responds to forum questions with AI-generated answers
- Helps standardize poorly formatted question titles
- Supports mixed interactions (forum flow + slash commands)
- Built with `discord.js` + Bun runtime

## Tech stack

- Bun
- TypeScript
- discord.js v14
- OpenAI SDK

## Requirements

- Bun `>=1.0.0`
- Discord bot token
- OpenAI API key

## Setup

```bash
bun install
cp .env.example .env
```

Fill `.env` values:

- `AskBot_TOKEN`
- `OPENAI_API_KEY`

## Scripts

- `bun run dev` → run in watch mode
- `bun run build` → compile bot to `dist/`
- `bun run run` → build and execute compiled output
- `bun run lint` → lint TypeScript sources

## Project hygiene

- Roadmap: [ROADMAP.md](./ROADMAP.md)
- Suggested next step: add CI checks and startup config validation

## License

MIT
