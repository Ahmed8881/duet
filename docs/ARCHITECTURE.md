# Architecture

This is the target design. Phases fill it in; anything not built yet is
marked *(planned)* in the phase docs, not here.

## Layers

```
┌──────────────────────────────────────────────────────────────────┐
│ UI (React Native, Expo Router)                                   │
│  screens/  components/  — read from the store, never the engine  │
├──────────────────────────────────────────────────────────────────┤
│ App state (TypeScript)                                           │
│  store/      Zustand slices: connection, chats, ui               │
│  db/         SQLite (op-sqlite) — messages, chats, contacts      │
│  sync/       turns engine events into DB writes, batched         │
├──────────────────────────────────────────────────────────────────┤
│ Engine interface  src/engine/Engine.ts                           │
│  connect() pair*() send*() download() logout() + event stream    │
├──────────────────────────────────────────────────────────────────┤
│ Native engine module  modules/engine/                            │
│  Rust crate wrapping whatsapp-rust, bound with uniffi (JSI)      │
│  owns: socket, Noise, Signal keys, app-state, media crypto       │
├──────────────────────────────────────────────────────────────────┤
│ Android host  modules/connection-service/                        │
│  foreground service, network callbacks, wake locks, boot start   │
└──────────────────────────────────────────────────────────────────┘
```

Rules:

- **UI never calls the engine directly.** It calls actions in `store/`,
  which call the engine. This keeps the engine swappable (ADR 0001).
- **The engine never touches the app DB.** It emits events; `sync/` writes
  them. The engine keeps its own crypto store (`engine.db`).
- **One writer per database.** `engine.db` belongs to Rust, `app.db` to the
  JS sync layer.

## Two databases

| DB | Owner | Contents | Encryption |
|----|-------|----------|------------|
| `engine.db` | Rust engine | identity keys, Signal sessions, pre-keys, sender keys, app-state keys, LID↔phone mappings | SQLCipher, key in Android Keystore |
| `app.db` | JS (`op-sqlite`) | chats, messages, reactions, receipts, contacts, groups, media index | SQLCipher, same key source |

Losing `engine.db` means re-pairing. Losing `app.db` means re-syncing
history. Never the other way around, so backups and migrations treat them
differently.

## Engine events (sketch)

```ts
type EngineEvent =
  | { type: 'qr'; code: string }
  | { type: 'pairCode'; code: string }
  | { type: 'paired'; jid: string; pushName: string }
  | { type: 'connection'; state: 'connecting' | 'open' | 'closed'; reason?: string }
  | { type: 'loggedOut'; reason: string }
  | { type: 'message'; msg: WireMessage }
  | { type: 'receipt'; chat: string; ids: string[]; kind: 'delivered' | 'read' | 'played' }
  | { type: 'presence'; chat: string; who: string; state: 'typing' | 'recording' | 'paused' | 'online' | 'offline' }
  | { type: 'historySync'; chunk: HistoryChunk; progress: number }
  | { type: 'contacts' | 'groups' | 'chatMeta'; items: unknown[] };
```

Events cross JSI in batches (every 50 ms or 200 events) so a history sync
does not flood the JS thread.

## Connection lifecycle

```
 app start ──► engine.connect() ──► CONNECTING ──► OPEN
                    ▲                    │            │
                    │                    ▼            ▼
             backoff timer ◄──────── CLOSED ◄── socket error /
             (1s,2s,4s…60s, jitter)              network lost
                    ▲
 network available ─┘  (reset backoff, reconnect immediately)
```

- Android `ConnectivityManager.NetworkCallback` drives reconnects, not
  polling. A network switch closes the old socket at once instead of waiting
  for a TCP timeout.
- A foreground service keeps the process alive while the user wants
  realtime delivery. Users can turn it off and accept delayed messages.
- Keepalive pings follow the protocol's interval; a missed pong marks the
  socket dead.

## Startup path (target < 1 s to chat list)

1. Native splash → JS bundle (Hermes bytecode).
2. Open `app.db`, read the first 30 chats → render chat list. **No engine
   call is on this path.**
3. After first frame: start engine, connect, apply queued events.

## Rate-limit discipline

WhatsApp punishes chatty clients. The sync layer enforces:

- full contact/group resync at most every 10 min,
- batched profile-picture fetches,
- at most 4 parallel media downloads,
- global pause after HTTP 429/503 or stream errors,
- no first-ever message to an unknown number from the companion (the
  server rejects it; the primary phone must start that chat).

## Repository layout (target)

```
app/                    Expo Router screens
src/
  components/
  engine/               Engine interface + mock implementation for tests
  store/
  db/                   schema, migrations, queries
  sync/
  lib/
modules/
  engine/               Rust crate + uniffi bindings (Expo module)
  connection-service/   Android foreground service (Kotlin, Expo module)
docs/
  plan/                 phase plans
  decisions/            ADRs
.github/                CI, issue templates
```
