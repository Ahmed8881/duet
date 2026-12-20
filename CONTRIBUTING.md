# Contributing

Thanks for helping. A few rules keep the project healthy.

## Before you start

- Read the [plan](docs/plan/00-overview.md) and [architecture](docs/ARCHITECTURE.md).
- For anything bigger than a small fix, open an issue first so we agree on the approach.
- **Do not copy code from Wupp or any other project whose license isn't MIT-compatible.** Ideas are fine; code is not.

## Commits

Small, focused commits in [Conventional Commits](https://www.conventionalcommits.org/) style:

```
feat(chat): add swipe-to-reply
fix(conn): reconnect immediately on network change
docs(plan): mark phase 2 tasks done
```

One logical change per commit. Refactors and behaviour changes go in separate commits.

## Pull requests

- Keep them small (ideally < 400 changed lines).
- CI must pass: lint, typecheck, tests.
- New logic comes with a test.
- UI changes include a screenshot or short screen recording.
- Tick off the matching task in the phase doc.

## Reporting bugs

Use the bug template. Include app version, Android version, device model and steps
to reproduce. **Never paste message content, phone numbers or keys** into an issue.

## Code of conduct

Be kind. Assume good intent. Harassment of any kind gets you removed.
