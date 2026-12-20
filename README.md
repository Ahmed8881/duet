<div align="center">

# Duet

**Your WhatsApp, on a second phone.**

A free, open-source Android app that links to your WhatsApp account as a
companion device, the same way WhatsApp Web does, built with React Native.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Platform](https://img.shields.io/badge/platform-Android%208.0%2B-3DDC84)
![Status](https://img.shields.io/badge/status-early%20development-orange)

</div>

---

> [!WARNING]
> Duet is in early development. There is no usable release yet.
> Star or watch the repo to hear when the first alpha ships.

## Why

WhatsApp lets you link a laptop or a browser, but not a second phone. If you
carry a work phone and a personal phone, or just want your chats on a tablet,
you're stuck. Duet fills that gap.

## What we care about

1. **Opens fast.** Chat list on screen in under a second.
2. **Stays connected.** Wi-Fi to mobile data, Doze, flaky networks: you
   shouldn't notice any of it.
3. **Works the way you expect.** Chats, groups, media, voice notes, reactions
   and notifications behave like you're used to.
4. **Private.** No ads, no analytics, no servers of our own. Your messages
   travel between your phone and WhatsApp, end-to-end encrypted, nowhere else.

## How it works

```
┌──────────────┐                          ┌──────────────────┐
│ Main phone   │◄────────────────────────►│ WhatsApp servers │
│ (WhatsApp)   │                          └────────▲─────────┘
└──────┬───────┘                                   │ end-to-end
       │ scan QR or enter pairing code             │ encrypted
       ▼                                           │
┌──────────────────────────────────────────────────┴──┐
│ Duet (second phone)                                  │
│ React Native UI → native protocol engine → SQLite   │
└──────────────────────────────────────────────────────┘
```

Duet uses WhatsApp's multi-device protocol through the open-source
[whatsapp-rust](https://github.com/oxidezap/whatsapp-rust) library. See
[ARCHITECTURE.md](docs/ARCHITECTURE.md) and
[ADR 0001](docs/decisions/0001-protocol-engine.md) for details.

## Roadmap

- [ ] Project foundations, CI
- [ ] Protocol engine running inside React Native
- [ ] Linking by QR code and pairing code
- [ ] Rock-solid connection (network switches, Doze, reboots)
- [ ] Local database and history sync
- [ ] Chats and text messaging: **first alpha**
- [ ] Photos, videos, voice notes, documents, stickers
- [ ] Notifications with reply, mark read and mute: **beta**
- [ ] Groups, status, polls, locations
- [ ] Encrypted storage, app lock, privacy controls
- [ ] Signed releases, in-app update check, F-Droid: **1.0**
- [ ] Research: calls, iOS

## Known limits

These come from WhatsApp's protocol, not from Duet:

- **Starting a chat with a brand-new number** has to happen on your main phone.
- **View-once photos and videos** can only be opened on your main phone.
- Your main phone must come online **at least every 14 days**, or the link expires.

## Building from source

Requirements: Node.js 20+, JDK 17+, Android SDK. The native engine
(coming soon) will also need Rust and the Android NDK.

```bash
git clone https://github.com/Ahmed8881/duet.git
cd duet
npm install
npm test
npx expo run:android
```

## Contributing

Bug reports, ideas and pull requests are welcome. Please read
[CONTRIBUTING.md](CONTRIBUTING.md) first. Security issues go through
[SECURITY.md](SECURITY.md), not public issues.

## Disclaimer

Duet is an independent project. It is **not affiliated with, endorsed by or
connected to WhatsApp or Meta**. "WhatsApp" is a trademark of its owner.
Unofficial clients may violate WhatsApp's Terms of Service and can lead to
account restrictions. Use Duet at your own risk.

## License

[MIT](LICENSE) © The Duet contributors
