# Contributing

Thanks for helping. A few rules keep the project healthy.

## Before you start

- Read the [architecture](docs/ARCHITECTURE.md) and the roadmap in the README.
- For anything bigger than a small fix, open an issue first so we agree on the approach.
- **Do not copy code from projects whose license isn't MIT-compatible.** Ideas are fine; code is not.

## Commits

Small, focused commits in [Conventional Commits](https://www.conventionalcommits.org/) style:

```
feat(chat): add swipe-to-reply
fix(conn): reconnect immediately on network change
docs: explain pairing-code flow
```

One logical change per commit. Refactors and behaviour changes go in separate commits.

## Pull requests

- Keep them small (ideally < 400 changed lines).
- CI must pass: lint, typecheck, tests.
- New logic comes with a test.
- UI changes include a screenshot or short screen recording.

## Reporting bugs

Use the bug template. Include app version, Android version, device model and steps
to reproduce. **Never paste message content, phone numbers or keys** into an issue.

## Code of conduct

Be kind. Assume good intent. Harassment of any kind gets you removed.
