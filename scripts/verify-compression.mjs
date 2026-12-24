import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { fork } from 'node:child_process';
import { mkdir, readdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const root = process.env.WALLPAPER_PILOT_ROOT ?? join(repo, 'marketplace', 'dfsc-wallpaper-pilot');
const entry = join(root, 'dist', 'wallpaper-webui.mjs');
const offers = join(repo, '.verify', 'compression-offers');
const profile = join(repo, '.verify', 'cache-profile');
const port = 47665;
const key = randomBytes(32).toString('base64url');
const instance = '44444444-4444-4444-8444-444444444444';
const origin = `http://127.0.0.1:${port}`;
const proof = (...fields) => createHmac('sha256', Buffer.from(key, 'base64url'))
  .update(JSON.stringify(fields)).digest('base64url');

await rm(offers, { recursive: true, force: true });
await rm(profile, { recursive: true, force: true });
await mkdir(offers, { recursive: true });
await mkdir(profile, { recursive: true });
const child = fork(entry, ['--dfsc-managed', '--port', String(port), '--profile', profile], { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk; });
const ready = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`Managed service did not start: ${stderr}`)), 10_000);
  child.once('message', message => {
    if (message?.type === 'dfsc-webui-ready') { clearTimeout(timer); resolve(); }
  });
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
    assert.ok(response.ok, `${path} returned ${response.status}: ${await response.clone().text()}`);
    return response;
  };
  const catalog = await (await call('/api/catalog')).json();
  const item = catalog.items.find(item => item.background === 'video' && item.backgroundBytes > item.backgroundLimit);
  assert.ok(item, 'No oversized MP4 in the real library');
  const started = Date.now();
  const response = await call('/api/offer', 'POST', { id: item.id });
  let offered, jobId;
  const progress = [];
  if (response.status === 202) {
    ({ jobId } = await response.json());
    while (true) {
      const job = await (await call(`/api/job/${jobId}`)).json();
      progress.push({ stage: job.stage, value: job.progress, at: Date.now() });
      if (job.status === 'ready') { offered = job.offer; break; }
      if (job.status === 'error') throw new Error(`${job.code}: ${job.error}`);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  } else offered = await response.json();
  assert.ok(progress.some(sample => sample.value > 0.05), 'No real FFmpeg progress was reported');
  assert.ok(progress.some(sample => sample.value >= 0.99), 'Compression did not reach finalization');
  assert.equal(offered.operation, 'apply');
  assert.equal(offered.format, 'mp4');
  assert.equal(offered.compressed, true);
  assert.ok(offered.originalBytes > 256 * 1024 * 1024);
  assert.ok(offered.offerBytes <= 256 * 1024 * 1024);
  const file = join(offers, `${offered.offer}.mp4`);
  assert.equal((await stat(file)).size, offered.offerBytes);
  await call(`/api/offer/${offered.offer}`, 'DELETE');
  await assert.rejects(stat(file));
  if (response.status === 202) await call(`/api/job/${jobId}`, 'DELETE');

  const cacheStarted = Date.now();
  const cachedResponse = await call('/api/offer', 'POST', { id: item.id });
  assert.equal(cachedResponse.status, 202);
  const { jobId: cachedJobId } = await cachedResponse.json();
  let cachedOffer;
  const cachedStages = [];
  while (true) {
    const job = await (await call(`/api/job/${cachedJobId}`)).json();
    cachedStages.push(job.stage);
    if (job.status === 'ready') { cachedOffer = job.offer; break; }
    if (job.status === 'error') throw new Error(`${job.code}: ${job.error}`);
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  assert.equal(cachedOffer.cached, true);
  assert.equal(cachedOffer.offerBytes, offered.offerBytes);
  assert.ok(cachedStages.includes('cached'));
  const cachedFile = join(offers, `${cachedOffer.offer}.mp4`);
  assert.equal((await stat(cachedFile)).size, cachedOffer.offerBytes);
  await call(`/api/offer/${cachedOffer.offer}`, 'DELETE');
  await call(`/api/job/${cachedJobId}`, 'DELETE');
  const cacheElapsed = Number(((Date.now() - cacheStarted) / 1000).toFixed(2));

  const cancelResponse = await call('/api/offer', 'POST', { id: item.id });
  assert.equal(cancelResponse.status, 202);
  const { jobId: cancelledJobId } = await cancelResponse.json();
  await call(`/api/job/${cancelledJobId}`, 'DELETE');
  const cancelled = await fetch(`${origin}/api/job/${cancelledJobId}`, { headers: { 'x-wallpaper-session': session } });
  assert.equal(cancelled.status, 404);
  await new Promise(resolve => setTimeout(resolve, 1000));
  assert.deepEqual(await readdir(offers), []);

  console.log(JSON.stringify({ status: 'passed', title: item.title, originalBytes: offered.originalBytes,
    offerBytes: offered.offerBytes, elapsedSeconds: Number(((Date.now() - started) / 1000).toFixed(1)),
    progressSamples: progress.length, maxProgress: Math.max(...progress.map(sample => sample.value)),
    cacheHit: cachedOffer.cached, cacheElapsedSeconds: cacheElapsed }, null, 2));
} finally {
  child.kill();
  if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
  await rm(offers, { recursive: true, force: true });
  await rm(profile, { recursive: true, force: true });
}
