import type { Engine, EngineEvent, EngineListener } from './Engine';

// Fake engine for UI work and tests until the native engine lands (Phase 1).
export class MockEngine implements Engine {
  private listeners = new Set<EngineListener>();
  private nextId = 1;

  constructor(private delayMs = 300) {}

  subscribe(listener: EngineListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async connect() {
    this.emit([{ type: 'connection', state: 'connecting' }]);
    await this.wait();
    this.emit([{ type: 'connection', state: 'open' }]);
  }

  async disconnect() {
    this.emit([{ type: 'connection', state: 'closed', reason: 'user' }]);
  }

  async pairWithQr() {
    this.emit([{ type: 'qr', code: 'mock-qr-1' }]);
    await this.wait();
    this.emit([{ type: 'paired', jid: '10000000000@s.whatsapp.net', pushName: 'Demo' }]);
  }

  async pairWithPhone(phone: string) {
    if (!/^\d{7,15}$/.test(phone)) throw new Error('Phone must be 7–15 digits, no plus sign');
    this.emit([{ type: 'pairCode', code: 'ABCD-1234' }]);
    await this.wait();
    this.emit([{ type: 'paired', jid: `${phone}@s.whatsapp.net`, pushName: 'Demo' }]);
  }

  async sendText(chatJid: string, text: string) {
    const id = `mock-${this.nextId++}`;
    this.emit([
      {
        type: 'message',
        msg: { id, chatJid, senderJid: 'me', fromMe: true, ts: Date.now(), text },
      },
    ]);
    await this.wait();
    this.emit([{ type: 'receipt', chatJid, ids: [id], kind: 'delivered' }]);
    return id;
  }

  async logout() {
    this.emit([{ type: 'loggedOut', reason: 'user' }]);
  }

  private emit(events: EngineEvent[]) {
    this.listeners.forEach((l) => l(events));
  }

  private wait() {
    return new Promise<void>((r) => setTimeout(r, this.delayMs));
  }
}
