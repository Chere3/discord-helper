# ROADMAP

## Quick wins
- [ ] Add CI pipeline for lint + build
- [ ] Add startup validation for required env vars
- [ ] Add slash-command sync diagnostics and structured logs
- [ ] Add `.env.example` and deployment docs

## Medium
- [ ] Introduce modular prompt templates with versioning
- [ ] Add rate limiting and per-channel moderation safeguards
- [ ] Add integration tests for forum thread workflows
- [ ] Add observability (error tracking + command metrics)

## Big bets
- [ ] Add provider abstraction (OpenAI + local models)
- [ ] Add multilingual support and per-server config profiles
- [ ] Add retrieval/context memory for better Q&A accuracy

## Strategic rewrites
- [ ] Move to hexagonal architecture (core/domain + adapters)
- [ ] Extract bot framework into reusable package for other servers
