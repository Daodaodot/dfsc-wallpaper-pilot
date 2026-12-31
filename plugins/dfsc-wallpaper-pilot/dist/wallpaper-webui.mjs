import { createHmac, randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { createWriteStream } from 'node:fs';
import { readFile, readdir, rename, stat, unlink } from 'node:fs/promises';
import { isAbsolute, join } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { scanWallpaperLibrary } from './library.mjs';
import { readPrefix, sameFile } from './local-files.mjs';
import { buildWallpaperPropertyPatch } from './properties.mjs';
import { firstGifFrame } from './stellar-preview.mjs';
import { compressMp4, CompressionError } from './compress.mjs';

const port = Number(process.argv[process.argv.indexOf('--port') + 1]);
if (!process.send || !process.argv.includes('--dfsc-managed') || !Number.isInteger(port) || port < 1 || port > 65535)
  throw new Error('Wallpaper pilot requires a DFSC-managed launch');
const endpoint = `127.0.0.1:${port}`;
const origin = `http://${endpoint}`;
const profileIndex = process.argv.indexOf('--profile');
const profile = profileIndex >= 0 ? process.argv[profileIndex + 1] : undefined;
const compressionCacheDir = profile && isAbsolute(profile) ? join(profile, 'wallpaper-pilot-cache-v1') : undefined;
const init = await new Promise(resolve => process.once('message', resolve));
if (init?.type !== 'dfsc-webui-init' || !init.backgroundOffers || !init.key) throw new Error('Host does not support background offers');
const proof = (...fields) => createHmac('sha256', Buffer.from(init.key, 'base64url'))
  .update(JSON.stringify(fields)).digest('base64url');
const equal = (a, b) => typeof a === 'string' && /^[\w-]{43}$/u.test(a) && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const token = () => randomBytes(32).toString('base64url');
const tickets = new Map(), sessions = new Set(), nonces = new Map();
const frontend = new URL('../frontend/', import.meta.url);
const mimes = new Map([
  ['.html', 'text/html; charset=utf-8'], ['.js', 'text/javascript; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'], ['.svg', 'image/svg+xml'], ['.jpg', 'image/jpeg'], ['.png', 'image/png'],
]);
const assets = new Map();
async function collect(directory = '') {
  for (const entry of await readdir(new URL(directory, frontend), { withFileTypes: true })) {
    const path = directory ? `${directory}/${entry.name}` : entry.name;
    if (entry.isDirectory()) await collect(`${path}/`);
    else if (entry.isFile() && mimes.has(extname(entry.name))) {
      assets.set(`/${path}`, { mime: mimes.get(extname(entry.name)), bytes: await readFile(new URL(path, frontend)) });
    }
  }
}
function extname(path) {
  const index = path.lastIndexOf('.');
  return index < 0 ? '' : path.slice(index).toLowerCase();
}
await collect();
assets.set('/', assets.get('/index.html'));
const formats = new Map([['image/png', 'png'], ['image/jpeg', 'jpeg'], ['video/mp4', 'mp4']]);
const maxBackgroundBytes = 256 * 1024 * 1024;
const stellarManifest = 'c83cb961898010913b327a44a3179d45fe87444a82714a69095bd8b64edbe486';
const headers = {
  'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob: data:; connect-src 'self'; frame-src 'self'; base-uri 'none'; frame-ancestors 'self'",
};
const send = (res, status, value) => {
  res.writeHead(status, { ...headers, 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(value));
};
const body = async req => {
  let data = '';
  for await (const chunk of req) {
    data += chunk.toString('utf8');
    if (data.length > 1024) throw new Error('Invalid request');
  }
  return JSON.parse(data);
};
const live = (map, lifetime) => {
  const now = Date.now();
  for (const [key, time] of map) if (now - time > lifetime) map.delete(key);
};
let library, catalog, scan, busy = false, offer, previews = 0, stopping = false, compressionController;
const jobs = new Map();
const view = value => value && ({
  status: value.status, truncated: value.truncated, unreadableRoots: value.unreadableRoots,
  items: value.items.filter(item => item.background
    || item.source === 'local' && item.kind === 'web' && value.matchesManifest(item.id, stellarManifest)).map(item => ({
    id: item.id, title: item.title, source: item.source, kind: item.kind,
    preview: Boolean(item.background && item.background.mode !== 'video' || item.preview && item.preview.mime !== 'image/webp'),
    background: item.background?.mode ?? null,
    backgroundBytes: item.background ? value.backgroundBytes(item.id) : null,
    backgroundLimit: maxBackgroundBytes,
    stellar: item.source === 'local' && item.kind === 'web' && value.matchesManifest(item.id, stellarManifest),
  })),
});
async function discard() {
  const current = offer;
  if (!current) return;
  offer = undefined;
  clearTimeout(current.timer);
  await unlink(current.path).catch(() => {});
}
function publicJob(job) {
  return { status: job.status, stage: job.stage, progress: job.progress,
    ...(job.status === 'error' ? { error: job.error, code: job.code } : {}),
    ...(job.status === 'ready' ? { offer: job.offer } : {}) };
}
async function cleanupJob(job, cancel = false) {
  if (cancel) job.controller.abort(new CompressionError('CANCELLED', 'Background preparation was cancelled.'));
  clearTimeout(job.timer);
  if (jobs.get(job.id) === job) jobs.delete(job.id);
  if (job.done) await job.done;
  if (job.asset) await job.asset.handle.close().catch(() => {});
  if (job.partial) await unlink(job.partial).catch(() => {});
  if (job.path) await unlink(job.path).catch(() => {});
  if (offer?.id === job.offer?.id) offer = undefined;
  if (job.status === 'preparing' && compressionController === job.controller) {
    busy = false;
    compressionController = undefined;
  }
}
async function runCompressionJob(job, item, asset, originalIdentity, originalBytes, idOffer, path, partial) {
  job.asset = asset;
  job.partial = partial;
  try {
    const input = library.backgroundPath(item.id);
    await asset.handle.close();
    job.asset = undefined;
    if (!input) throw new CompressionError('SOURCE_CHANGED', 'Background source is unavailable.');
    const result = await compressMp4({ input, output: partial, cacheDir: compressionCacheDir, signal: job.controller.signal,
      onProgress: update => {
        if (jobs.get(job.id) !== job || job.controller.signal.aborted) return;
        job.stage = update.stage;
        job.progress = update.progress;
      } });
    if (stopping || job.controller.signal.aborted)
      throw new CompressionError('CANCELLED', 'Background preparation was cancelled.');
    const reopened = await library.openAsset(item.id, 'background');
    if (!reopened || !sameFile(originalIdentity, reopened.identity)) {
      await reopened?.handle.close();
      throw new CompressionError('SOURCE_CHANGED', 'The source MP4 changed while it was being compressed.');
    }
    await reopened.handle.close();
    await rename(partial, path);
    job.partial = undefined;
    job.path = path;
    if (stopping || job.controller.signal.aborted || jobs.get(job.id) !== job)
      throw new CompressionError('CANCELLED', 'Background preparation was cancelled.');
    const baseTitle = item.title.replace(/[\p{C}\p{Zl}\p{Zp}]/gu, ' ').trim() || 'Wallpaper';
    job.offer = { operation: 'apply', offer: idOffer, format: 'mp4',
      title: `${baseTitle} (compressed)`.slice(0, 100), compressed: true, cached: result.cached === true,
      originalBytes, offerBytes: result.bytes };
    job.path = path;
    job.status = 'ready';
    job.stage = result.cached ? 'cached' : 'done';
    job.progress = 1;
    const timer = setTimeout(() => {
      void discard();
      if (jobs.get(job.id) === job) jobs.delete(job.id);
    }, 120_000);
    job.timer = timer;
    offer = { id: idOffer, path, session: job.session, timer };
  } catch (error) {
    job.status = 'error';
    job.stage = 'failed';
    job.error = error instanceof CompressionError ? error.message : 'Could not compress the MP4.';
    job.code = error instanceof CompressionError ? error.code : 'COMPRESSION_FAILED';
    if (job.partial) await unlink(job.partial).catch(() => {});
    if (job.path) await unlink(job.path).catch(() => {});
    clearTimeout(job.timer);
    if (jobs.get(job.id) === job)
      job.timer = setTimeout(() => { if (jobs.get(job.id) === job) jobs.delete(job.id); }, 30_000);
  } finally {
    if (job.asset) await job.asset.handle.close().catch(() => {});
    if (compressionController === job.controller) {
      busy = false;
      compressionController = undefined;
    }
    job.finish?.();
  }
}
const server = createServer({ requestTimeout: 15_000, maxHeaderSize: 8192 }, (req, res) => {
  void handle(req, res).catch(() => {
    if (res.headersSent) res.destroy();
    else send(res, 400, { error: 'Request failed' });
  });
});

async function handle(req, res) {
  if (stopping || req.headers.host !== endpoint
    || req.headers.origin && req.headers.origin !== origin && req.headers.origin !== 'null')
    return send(res, 403, { error: 'Access denied' });
  const { url, method } = req;
  const pathname = new URL(url, origin).pathname;
  if (method === 'POST' && url === '/.well-known/dfsc-webui/issue') {
    const { nonce, at, proof: signature } = await body(req);
    live(tickets, 15_000);
    live(nonces, 15_000);
    if (!equal(nonce, nonce) || !Number.isSafeInteger(at) || Math.abs(Date.now() - at) > 5000
      || !equal(signature, proof('local-ticket-v1', 'issue', init.instance, port, nonce, at))
      || nonces.has(nonce) || nonces.size >= 64)
      return send(res, 403, { error: 'Access denied' });
    nonces.set(nonce, Date.now());
    const ticket = token();
    tickets.set(ticket, Date.now());
    return send(res, 200, { ticket, proof: proof('local-ticket-v1', 'issued', nonce, ticket) });
  }
  if (method === 'GET' && assets.has(pathname)) {
    const { mime, bytes } = assets.get(pathname);
    res.writeHead(200, { ...headers, 'Content-Type': mime, 'Content-Length': bytes.length });
    return res.end(bytes);
  }
  if (method === 'POST' && url === '/api/session') {
    const { ticket } = await body(req);
    live(tickets, 15_000);
    if (!tickets.delete(ticket)) return send(res, 403, { error: 'Access denied' });
    const session = token();
    if (sessions.size >= 8) sessions.delete(sessions.values().next().value);
    sessions.add(session);
    return send(res, 200, { session });
  }
  if (!sessions.has(req.headers['x-wallpaper-session'])) return send(res, 403, { error: 'Access denied' });
  if (method === 'GET' && url === '/api/cached') {
    return catalog ? send(res, 200, catalog) : res.writeHead(204, headers).end();
  }
  if (method === 'GET' && url === '/api/catalog') {
    scan ??= scanWallpaperLibrary().then(value => {
      library = value;
      catalog = view(value);
      return catalog;
    }).finally(() => { scan = undefined; });
    return send(res, 200, await scan);
  }
  const preview = method === 'GET' && /^\/api\/preview\/([a-f0-9]{64})$/u.exec(url);
  if (preview) {
    if (previews >= 8) return send(res, 429, { error: 'Try again' });
    previews++;
    try {
      const item = library?.items.find(item => item.id === preview[1]);
      const role = item?.background && item.background.mode !== 'video' ? 'background' : 'preview';
      const asset = item && await library.openAsset(item.id, role);
      if (!asset) return send(res, 404, { error: 'Preview unavailable' });
      try {
        const bytes = await readPrefix(asset.handle, asset.byteLength);
        if (bytes.length !== asset.byteLength || !sameFile(asset.identity, await asset.handle.stat()))
          return send(res, 404, { error: 'Preview unavailable' });
        let data = bytes, mime = asset.mime;
        if (mime === 'image/gif') data = firstGifFrame(bytes);
        else if (mime !== 'image/png' && mime !== 'image/jpeg') return send(res, 404, { error: 'Preview unavailable' });
        res.writeHead(200, { ...headers, 'Content-Type': mime, 'Content-Length': data.length });
        return res.end(data);
      } finally { await asset.handle.close(); }
    } finally { previews--; }
  }
  if (method === 'POST' && url === '/api/offer') {
    if (busy || offer || [...jobs.values()].some(job => job.status === 'preparing'))
      return send(res, 409, { error: 'Finish the current background request first' });
    busy = true;
    compressionController = new AbortController();
    const signal = compressionController.signal;
    let handedOff = false;
    const cancel = () => {
      if (!handedOff && !res.writableEnded)
        compressionController?.abort(new CompressionError('CANCELLED', 'Background preparation was cancelled.'));
    };
    req.once('aborted', cancel);
    res.once('close', cancel);
    let asset, idOffer, path, partial, originalIdentity, originalBytes = 0;
    try {
      const { id } = await body(req);
      const item = library?.items.find(item => item.id === id);
      asset = item?.background && await library.openAsset(id, 'background');
      const format = asset && formats.get(asset.mime);
      if (!asset || !format) {
        await asset?.handle.close();
        return send(res, 422, { error: 'Background unavailable', code: 'BACKGROUND_UNAVAILABLE' });
      }
      originalBytes = asset.byteLength;
      originalIdentity = asset.identity;
      idOffer = randomUUID();
      path = join(init.backgroundOffers, `${idOffer}.${format}`);
      partial = `${path}.tmp`;
      if (asset.byteLength > maxBackgroundBytes) {
        if (asset.mime !== 'video/mp4') {
          await asset.handle.close();
          asset = undefined;
          return send(res, 422, { error: 'Only MP4 can be compressed for the 256 MiB host limit.', code: 'INVALID_VIDEO' });
        }
        if (jobs.size >= 8) return send(res, 429, { error: 'Too many background jobs', code: 'BUSY' });
        partial = join(init.backgroundOffers, `${idOffer}.tmp.mp4`);
        const job = { id: randomUUID(), session: req.headers['x-wallpaper-session'], status: 'preparing',
          stage: 'starting', progress: 0, controller: compressionController,
          timer: setTimeout(() => { void cleanupJob(job, true); }, 10 * 60 * 1000) };
        job.done = new Promise(resolve => { job.finish = resolve; });
        jobs.set(job.id, job);
        handedOff = true;
        void runCompressionJob(job, item, asset, originalIdentity, originalBytes, idOffer, path, partial);
        asset = undefined;
        return send(res, 202, { jobId: job.id });
      }
      await pipeline(asset.handle.createReadStream({ start: 0, end: asset.byteLength - 1 }),
        createWriteStream(partial, { flags: 'wx', mode: 0o600 }),
        { signal: AbortSignal.any([AbortSignal.timeout(30_000), signal]) });
      asset = undefined;
      const reopened = await library.openAsset(id, 'background');
      if (!reopened || !sameFile(originalIdentity, reopened.identity)
        || (await stat(partial)).size !== originalBytes) {
        await reopened?.handle.close();
        throw new CompressionError('SOURCE_CHANGED', 'The source file changed while it was being prepared.');
      }
      await reopened.handle.close();
      if (stopping || signal.aborted) throw new CompressionError('CANCELLED', 'Background preparation was cancelled.');
      await rename(partial, path);
      offer = { id: idOffer, path, session: req.headers['x-wallpaper-session'],
        timer: setTimeout(() => { void discard(); }, 120_000) };
      const baseTitle = item.title.replace(/[\p{C}\p{Zl}\p{Zp}]/gu, ' ').trim() || 'Wallpaper';
      return send(res, 200, { operation: 'apply', offer: idOffer, format,
        title: baseTitle.slice(0, 100) });
    } catch (error) {
      if (path) await unlink(path).catch(() => {});
      if (partial) await unlink(partial).catch(() => {});
      if (res.destroyed) return;
      if (signal.aborted) return send(res, 422, { error: 'Background preparation was cancelled.', code: 'CANCELLED' });
      const code = error instanceof CompressionError ? error.code : 'PREPARE_FAILED';
      const message = error instanceof CompressionError ? error.message : 'Could not prepare the background.';
      return send(res, code === 'SOURCE_CHANGED' ? 409 : 422, { error: message, code });
    } finally {
      req.off('aborted', cancel);
      res.off('close', cancel);
      await asset?.handle.close().catch(() => {});
      if (!handedOff) {
        if (partial) await unlink(partial).catch(() => {});
        busy = false;
        compressionController = undefined;
      }
    }
  }
  const jobMatch = method === 'GET' && /^\/api\/job\/([a-f0-9-]{36})$/u.exec(url);
  if (jobMatch) {
    const job = jobs.get(jobMatch[1]);
    if (!job || job.session !== req.headers['x-wallpaper-session']) return send(res, 404, { error: 'Job not found' });
    return send(res, 200, publicJob(job));
  }
  const cancelJobMatch = method === 'DELETE' && /^\/api\/job\/([a-f0-9-]{36})$/u.exec(url);
  if (cancelJobMatch) {
    const job = jobs.get(cancelJobMatch[1]);
    if (!job || job.session !== req.headers['x-wallpaper-session']) return send(res, 404, { error: 'Job not found' });
    await cleanupJob(job, true);
    return send(res, 200, {});
  }
  if (method === 'DELETE' && offer && url === `/api/offer/${offer.id}` && offer.session === req.headers['x-wallpaper-session']) {
    await discard();
    return send(res, 200, {});
  }
  if (method === 'GET' && url.startsWith('/api/stellar-schema?')) {
    const query = new URL(url, origin).searchParams;
    const id = query.get('id');
    const item = library?.items.find(item => item.id === id);
    if (!item || item.source !== 'local' || item.kind !== 'web' || !library.matchesManifest(id, stellarManifest))
      return send(res, 404, { error: 'Stellar preview unavailable' });
    const fields = (library.getPropertySchema(id) ?? []).filter(field => field.id === 'speed' || field.id === 'showtitle');
    return send(res, 200, { fields, language: query.get('lang') === 'zh' ? 'zh' : 'en' });
  }
  if (method === 'POST' && url === '/api/stellar-patch') {
    const { id, changes } = await body(req);
    const item = library?.items.find(item => item.id === id);
    if (!item || item.source !== 'local' || item.kind !== 'web' || !library.matchesManifest(id, stellarManifest))
      return send(res, 404, { error: 'Stellar preview unavailable' });
    const fields = (library.getPropertySchema(id) ?? []).filter(field => field.id === 'speed' || field.id === 'showtitle');
    const patch = buildWallpaperPropertyPatch(fields, changes);
    return patch ? send(res, 200, patch) : send(res, 400, { error: 'Invalid preview settings' });
  }
  return send(res, 404, { error: 'Not found' });
}

process.on('disconnect', () => {
  stopping = true;
  compressionController?.abort(new CompressionError('CANCELLED', 'Background preparation was cancelled.'));
  server.closeAllConnections();
  server.close();
  const active = [...jobs.values()];
  void Promise.all([discard(), ...active.map(job => cleanupJob(job, true))])
    .finally(() => { process.exitCode = 0; });
});
server.on('error', error => {
  process.send?.({ type: error.code === 'EADDRINUSE' ? 'dfsc-webui-port-in-use' : 'dfsc-webui-error' }, () => process.disconnect());
});
server.listen(port, '127.0.0.1', () => process.send({ type: 'dfsc-webui-ready', port }));
