// Starts the real server on a spare port and calls it over HTTP.
import test from 'node:test';
import assert from 'node:assert';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';

const PORT = 5055;
const base = `http://127.0.0.1:${PORT}/api`;
const serverDir = fileURLToPath(new URL('..', import.meta.url));
let server;

test.before(async () => {
  server = spawn(process.execPath, ['src/server.js'], { cwd: serverDir, env: { ...process.env, PORT: String(PORT) } });
  await once(server.stdout, 'data'); // the server logs one line once it is listening
});
test.after(() => server.kill());

const post = (path, body) =>
  fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('health check responds', async () => {
  const body = await (await fetch(`${base}/health`)).json();
  assert.strictEqual(body.status, 'ok');
});

test('demo login accepts only the demo account', async () => {
  const good = await post('/auth/login', { email: 'admin@careflow.local', password: 'admin123' });
  assert.strictEqual(good.status, 200);
  const bad = await post('/auth/login', { email: 'admin@careflow.local', password: 'wrong' });
  assert.strictEqual(bad.status, 401);
});

test('a created record is listed first', async () => {
  const created = await post('/patients', { name: 'Test Patient' });
  assert.strictEqual(created.status, 201);
  const list = await (await fetch(`${base}/patients`)).json();
  assert.strictEqual(list[0].name, 'Test Patient');
});

test('an unknown collection is empty', async () => {
  assert.deepStrictEqual(await (await fetch(`${base}/nothing`)).json(), []);
});
