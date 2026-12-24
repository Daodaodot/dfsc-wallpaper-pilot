import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { fork } from 'node:child_process';
import { mkdir, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const root = process.env.WALLPAPER_PILOT_ROOT ?? join(repo, 'marketplace', 'dfsc-wallpaper-pilot');
const entry = join(root, 'dist', 'wallpaper-webui.mjs');
const offers = join(repo, '.verify', 'cancel-offers');
const port = 47666;
const key = randomBytes(32).toString('base64url');
const instance = '88888888-8888-4888-8888-888888888888';
const origin = `http://127.0.0.1:${port}`;
const proof = (...fields) => createHmac('sha256', Buffer.from(key, 'base64url'))
  .update(JSON.stringify(fields)).digest('base64url');

await rm(offers, { recursive: true, force: true });
await mkdir(offers, { recursive: true });
const child = fork(entry, ['--dfsc-managed', '--port', String(port)], { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk; });
const ready = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`Managed service did not start: ${stderr}`)), 10_000);
  child.once('message', message => { if (message?.type === 'dfsc-webui-ready') { clearTimeout(timer); resolve(); } });
  child.once('exit', code => { clearTimeout(timer); reject(new Error(`Managed service exited ${code}: ${stderr}`)); });
});
try {
  child.send({ type: 'dfsc-webui-init', backgroundOffers: offers, key, instance });
  await ready;
  const nonce = randomBytes(32).toString('base64url');
  const at = Date.now();
  const issued = await (await fetch(`${origin}/.well-known/dfsc-webui/issue`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nonce, at, proof: proof('local-ticket-v1', 'issue', instance, port, nonce, at) }),
  })).json();
  const { session } = await (await fetch(`${origin}/api/session`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticket: issued.ticket }),
  })).json();
  const call = async (path, method = 'GET', body) => {
    const response = await fetch(`${origin}${path}`, { method,
      headers: { 'x-wallpaper-session': session, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}) });
    assert.ok(response.ok, `${path} returned ${response.status}`);
    return response;
  };
  const catalog = await (await call('/api/catalog')).json();
  const item = catalog.items.find(item => item.background === 'video' && item.backgroundBytes > item.backgroundLimit);
  assert.ok(item, 'No oversized MP4 in the real library');
  const started = await call('/api/offer', 'POST', { id: item.id });
  assert.equal(started.status, 202);
  const { jobId } = await started.json();
  await call(`/api/job/${jobId}`, 'DELETE');
  const missing = await fetch(`${origin}/api/job/${jobId}`, { headers: { 'x-wallpaper-session': session } });
  assert.equal(missing.status, 404);
  await new Promise(resolve => setTimeout(resolve, 1500));
  assert.deepEqual(await readdir(offers), []);
  console.log(JSON.stringify({ status: 'passed', cancelledJob: jobId, leftoverFiles: 0 }, null, 2));
} finally {
  child.kill();
  if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
  await rm(offers, { recursive: true, force: true });
}
