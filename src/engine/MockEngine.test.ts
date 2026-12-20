import type { EngineEvent } from './Engine';
import { MockEngine } from './MockEngine';

function record(engine: MockEngine) {
  const seen: EngineEvent['type'][] = [];
  engine.subscribe((batch) => batch.forEach((e) => seen.push(e.type)));
  return seen;
}

test('pair → connect → send flows through events in order', async () => {
  const engine = new MockEngine(0);
  const seen = record(engine);

  await engine.pairWithQr();
  await engine.connect();
  const id = await engine.sendText('1@s.whatsapp.net', 'hi');

  expect(id).toBe('mock-1');
  expect(seen).toEqual(['qr', 'paired', 'connection', 'connection', 'message', 'receipt']);
});

test('pairWithPhone rejects malformed numbers', async () => {
  const engine = new MockEngine(0);
  await expect(engine.pairWithPhone('+92 300')).rejects.toThrow();
  await expect(engine.pairWithPhone('923001234567')).resolves.toBeUndefined();
});

test('unsubscribe stops delivery', async () => {
  const engine = new MockEngine(0);
  const listener = jest.fn();
  engine.subscribe(listener)();
  await engine.logout();
  expect(listener).not.toHaveBeenCalled();
});
