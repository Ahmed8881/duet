# Pairly

> Use your WhatsApp account on a second phone.

WhatsApp lets you link a laptop, but not a second phone. Pairly is a free,
open-source mobile app that links to your WhatsApp account as a
**companion device**, the same way WhatsApp Web does, but as a real native app
built with React Native.

> **Status: planning.** There is no usable build yet. See the
> [roadmap](docs/plan/00-overview.md).

## Goals

1. **Opens fast.** Chat list on screen in under a second on a mid-range phone.
2. **Stays connected.** Survives Wi-Fi ↔ mobile data switches, Doze and
   flaky networks without the user noticing.
3. **Feels like WhatsApp.** Chats, groups, media, voice notes, reactions and
   notifications that behave the way people expect.
4. **Private.** No ads, no analytics, no servers of our own. Your messages go
   between your phone and WhatsApp, nowhere else.

## How it works

```
 ┌───────────────┐    multi-device protocol    ┌──────────────────┐
 │ Primary phone │◄──────────────────────────► │ WhatsApp servers │
 │  (WhatsApp)   │                             └────────▲─────────┘
 └───────┬───────┘                                      │ Noise + Signal
         │ scan QR / enter pairing code                 │ end-to-end encrypted
         ▼                                              │
 ┌───────────────────────────────────────────────────────┴───┐
 │ Pairly (second phone)                                      │
 │  React Native UI ─► native protocol engine ─► SQLite store │
 └────────────────────────────────────────────────────────────┘
```

Details live in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Roadmap

| Phase | Theme |
|------:|-------|
| 0 | [Foundations](docs/plan/phase-00-foundations.md) |
| 1 | [Protocol engine spike](docs/plan/phase-01-engine-spike.md) |
| 2 | [Linking and session](docs/plan/phase-02-linking.md) |
| 3 | [Connection reliability](docs/plan/phase-03-connection.md) |
| 4 | [Data layer and sync](docs/plan/phase-04-data-sync.md) |
| 5 | [Chats and messaging](docs/plan/phase-05-messaging.md) |
| 6 | [Media](docs/plan/phase-06-media.md) |
| 7 | [Notifications](docs/plan/phase-07-notifications.md) |
| 8 | [Groups, status and rich messages](docs/plan/phase-08-groups-status.md) |
| 9 | [Privacy and security](docs/plan/phase-09-privacy-security.md) |
| 10 | [Release and distribution](docs/plan/phase-10-release.md) |
| 11 | [Calls and iOS (research)](docs/plan/phase-11-research.md) |

## Contributing

Bug reports, ideas and pull requests are welcome. Read
[CONTRIBUTING.md](CONTRIBUTING.md) first.

## Disclaimer

Pairly is an independent project. It is **not affiliated with, endorsed by or
connected to WhatsApp or Meta**. "WhatsApp" is a trademark of its owner.
Using unofficial clients may violate WhatsApp's Terms of Service and can lead
to account restrictions. Use it at your own risk.

## License

[MIT](LICENSE)
