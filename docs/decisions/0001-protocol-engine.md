# ADR 0001: Protocol engine

- **Status:** Proposed (confirmed or replaced at the end of Phase 1)
- **Date:** 2026-12-20

## Context

The app has to speak WhatsApp's multi-device protocol: Noise handshake,
binary XMPP-like nodes, Signal sessions, app-state sync, media encryption.
Writing that from scratch is years of work. We need an existing library that:

- runs on Android (and ideally iOS later),
- can be called from React Native,
- has a license compatible with MIT,
- is actively maintained, because WhatsApp changes the protocol often.

## Options

| Option | Language | License | Runs in RN via | Notes |
|--------|----------|---------|----------------|-------|
| [whatsapp-rust](https://github.com/oxidezap/whatsapp-rust) | Rust | MIT | [uniffi-bindgen-react-native](https://github.com/jhugman/uniffi-bindgen-react-native) → Turbo Module (JSI) | Used by Wupp in production. Same binary works on Android and iOS. Young project, API still moving. |
| [whatsmeow](https://github.com/tulir/whatsmeow) | Go | MPL-2.0 | `gomobile bind` → AAR/XCFramework → Expo Module | Most battle-tested (powers mautrix-whatsapp). Go runtime adds ~8–10 MB. Callbacks across gomobile are clunky. |
| [Baileys](https://github.com/WhiskeySockets/Baileys) | TypeScript | MIT | nodejs-mobile, or polyfills in Hermes | Needs Node `crypto`, `ws`, buffers. nodejs-mobile is heavy and poorly maintained; Hermes polyfills are fragile and slow for crypto. |
| Write our own | TS / Kotlin | ours | — | Not realistic. |

## Decision (proposed)

Use **whatsapp-rust**, wrapped in our own thin Rust crate (`engine/`) that
exposes a small, app-shaped API, bound to React Native with
**uniffi-bindgen-react-native**.

Why:

- MIT on both sides, no license friction.
- Rust gives one engine for Android and iOS.
- JSI bindings avoid the JSON-over-bridge cost on hot paths (message lists,
  history sync).
- Wupp shows the library is usable for a daily-driver companion client.

**Fallback:** whatsmeow via gomobile + Expo Module. The engine is hidden behind
the `Engine` TypeScript interface (see ARCHITECTURE.md), so switching costs one
native module, not the app.

## Go / no-go criteria for Phase 1

The spike must show, on a real Android device:

1. Pair with QR **and** with a phone-number pairing code.
2. Receive and decrypt a 1:1 text message.
3. Send a text message that arrives on the primary phone.
4. Restart the app and reconnect **without** re-pairing.
5. Release APK size increase under 15 MB for arm64.

If whatsapp-rust fails any of these and a fix is not within reach in a
week, switch to the fallback and record it as ADR 0002.

## Consequences

- Contributors need the Rust toolchain plus Android NDK to build the engine.
  CI will publish prebuilt engine artifacts so UI-only contributors can skip it.
- We track upstream releases closely; protocol breakages are our top
  maintenance cost.
