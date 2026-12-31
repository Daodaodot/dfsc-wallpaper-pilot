import assert from 'node:assert/strict';
import { createHash, createHmac, randomBytes } from 'node:crypto';
import { fork } from 'node:child_process';
import { mkdir, readFile, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { packageFingerprint } from './fingerprint.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const root = process.env.WALLPAPER_PILOT_ROOT ?? join(repo, 'plugins', 'dfsc-wallpaper-pilot');
const entry = join(root, 'dist', 'wallpaper-webui.mjs');
const offers = join(repo, '.verify', 'offers');
const port = 47664;
const key = randomBytes(32).toString('base64url');
const instance = '11111111-1111-4111-8111-111111111111';
const proof = (...fields) => createHmac('sha256', Buffer.from(key, 'base64url'))
  .update(JSON.stringify(fields)).digest('base64url');
const origin = `http://127.0.0.1:${port}`;

const manifest = JSON.parse(await readFile(join(root, 'step.plugin.json'), 'utf8'));
const presentation = JSON.parse(await readFile(join(root, 'dfsc.plugin.json'), 'utf8'));
assert.equal(manifest.id, 'dfsc-wallpaper-pilot');
assert.equal(manifest.name, 'Wallpaper Engine Pilot');
assert.equal(manifest.version, JSON.parse(await readFile(join(repo, 'package.json'), 'utf8')).version);
assert.equal(manifest.repository, 'https://github.com/Daodaodot/dfsc-wallpaper-pilot');
assert.equal(presentation.schemaVersion, 1);
assert.ok(presentation.categories.includes('themes'));
assert.ok(presentation.authors.length && presentation.maintainers.length && presentation.license);
assert.ok(presentation.requirements.dfsc);
assert.equal(presentation.webui.managedEntry, 'dist/wallpaper-webui.mjs');
assert.equal(presentation.webui.auth, 'local-ticket-v1');
assert.deepEqual(presentation.webui.host.permissions, ['appearance.background.apply']);
const fingerprint = await packageFingerprint(root);
assert.match(fingerprint, /^[a-f0-9]{64}$/u);

await rm(offers, { recursive: true, force: true });
await mkdir(offers, { recursive: true });
const child = fork(entry, ['--dfsc-managed', '--port', String(port)], { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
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
  assert.match(issued.ticket, /^[\w-]{43}$/u);
  const { session } = await (await fetch(`${origin}/api/session`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ticket: issued.ticket }),
  })).json();
  assert.match(session, /^[\w-]{43}$/u);
  const call = async (path, method = 'GET', body) => {
    const response = await fetch(`${origin}${path}`, { method,
      headers: { 'x-wallpaper-session': session, ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}) });
    assert.ok(response.ok, `${path} returned ${response.status}`);
    return response;
  };
  assert.equal((await call('/api/cached')).status, 204);
  const catalog = await (await call('/api/catalog')).json();
  assert.ok(catalog.items.length > 0, 'Steam catalog is empty');
  assert.ok(catalog.items.every(item => item.background || item.stellar), 'Catalog contains an inapplicable entry');
  const cached = await (await call('/api/cached')).json();
  assert.equal(cached.items.length, catalog.items.length);
  const previewItem = catalog.items.find(item => item.preview);
  assert.ok(previewItem, 'No preview item');
  const preview = await call(`/api/preview/${previewItem.id}`);
  assert.match(preview.headers.get('content-type'), /^image\/(?:png|jpeg|gif)$/u);
  assert.ok((await preview.arrayBuffer()).byteLength > 0);
  let backgroundItem, offered;
  const offerErrors = [];
  for (const item of catalog.items.filter(item => item.background
    && item.backgroundBytes <= (item.backgroundLimit ?? 256 * 1024 * 1024))) {
    const response = await fetch(`${origin}/api/offer`, { method: 'POST',
      headers: { 'x-wallpaper-session': session, 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: item.id }) });
    if (response.status === 422 || response.status === 409) {
      offerErrors.push({ id: item.id, status: response.status, body: await response.text() });
      continue;
    }
    assert.ok(response.ok, `Offer for ${item.id} returned ${response.status}`);
    backgroundItem = item;
    offered = await response.json();
    break;
  }
  assert.ok(backgroundItem && offered, `No applicable background within the host limit: ${JSON.stringify(offerErrors.slice(0, 3))} ${stderr}`);
  assert.equal(offered.operation, 'apply');
  assert.match(offered.offer, /^[a-f0-9-]{36}$/u);
  assert.ok(['png', 'jpeg', 'mp4'].includes(offered.format));
  assert.ok((await stat(join(offers, `${offered.offer}.${offered.format}`))).size > 0);
  await call(`/api/offer/${offered.offer}`, 'DELETE');
  await assert.rejects(stat(join(offers, `${offered.offer}.${offered.format}`)));
  const stellar = catalog.items.find(item => item.stellar);
  assert.ok(stellar, 'Pinned Stellar preview not found');
  const schema = await (await call(`/api/stellar-schema?id=${stellar.id}&lang=zh`)).json();
  assert.equal(schema.language, 'zh');
  assert.deepEqual(schema.fields.map(field => field.id).sort(), ['showtitle', 'speed']);
  const changes = Object.fromEntries(schema.fields.map(field => [field.id, field.defaultValue]));
  const patch = await (await call('/api/stellar-patch', 'POST', { id: stellar.id, changes })).json();
  assert.deepEqual(Object.keys(patch).sort(), ['showtitle', 'speed']);
  const unauthorized = await fetch(`${origin}/api/catalog`);
  assert.equal(unauthorized.status, 403);
  console.log(JSON.stringify({ status: 'passed', fingerprint, projects: catalog.items.length,
    preview: previewItem.id, background: backgroundItem.id, stellar: stellar.id }, null, 2));
} finally {
  child.kill();
  if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
  await rm(offers, { recursive: true, force: true });
}
