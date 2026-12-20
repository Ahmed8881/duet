// The only surface the app uses to talk to WhatsApp. The native engine
// (Phase 1) and MockEngine both implement it, so UI never depends on which.

export type ConnectionState = 'connecting' | 'open' | 'closed';

export type WireMessage = {
  id: string;
  chatJid: string;
  senderJid: string;
  fromMe: boolean;
  /** Server timestamp in ms. Ordering uses this, never the local clock (R-02). */
  ts: number;
  text: string;
};

export type EngineEvent =
  | { type: 'qr'; code: string }
  | { type: 'pairCode'; code: string }
  | { type: 'paired'; jid: string; pushName: string }
  | { type: 'connection'; state: ConnectionState; reason?: string }
  | { type: 'loggedOut'; reason: string }
  | { type: 'message'; msg: WireMessage }
  | { type: 'receipt'; chatJid: string; ids: string[]; kind: 'delivered' | 'read' | 'played' };

export type EngineListener = (events: EngineEvent[]) => void;

export interface Engine {
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  pairWithQr(): Promise<void>;
  /** `phone` in E.164 without the plus, e.g. "923001234567". */
  pairWithPhone(phone: string): Promise<void>;
  sendText(chatJid: string, text: string): Promise<string>;
  logout(): Promise<void>;
  /** Events arrive in batches. Returns an unsubscribe function. */
  subscribe(listener: EngineListener): () => void;
}
