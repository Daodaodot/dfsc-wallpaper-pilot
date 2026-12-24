import { createHash } from 'node:crypto';
import { copyFile, mkdir, open, readdir, rename, stat, unlink, utimes } from 'node:fs/promises';
import { join, resolve } from 'node:path';

export const CACHE_VERSION = 'crf22-medium-t16-v1';
export const maxCachedBytes = 256 * 1024 * 1024;
const maxCacheBytes = 2 * 1024 * 1024 * 1024;
const maxCacheEntries = 8;

export function cacheKey(input, info) {
  return createHash('sha256').update(JSON.stringify([
    CACHE_VERSION, process.platform, resolve(input), info.size, info.mtimeMs, info.ctimeMs,
  ])).digest('hex');
}

async function ensureDirectory(directory) {
  await mkdir(directory, { recursive: true, mode: 0o700 });
}

async function cleanupTemporaries(directory) {
  let names;
  try { names = await readdir(directory); } catch { return; }
  for (const name of names) {
    if (/\.tmp$/u.test(name)) await unlink(join(directory, name)).catch(() => {});
  }
}

async function validMp4(path) {
  let handle;
  try {
    const info = await stat(path);
    if (!info.isFile() || info.size < 12 || info.size > maxCachedBytes) return false;
    handle = await open(path, 'r');
    const header = Buffer.alloc(12);
    const { bytesRead } = await handle.read(header, 0, header.length, 0);
    return bytesRead === header.length && header.toString('ascii', 4, 8) === 'ftyp';
  } catch { return false; }
  finally { await handle?.close().catch(() => {}); }
}

export async function readCache(directory, key) {
  if (!directory) return null;
  await cleanupTemporaries(directory);
  const path = join(directory, `${key}.mp4`);
  if (!await validMp4(path)) {
    await unlink(path).catch(() => {});
    return null;
  }
  const info = await stat(path);
  const now = new Date();
  await utimes(path, now, now).catch(() => {});
  return { path, bytes: info.size };
}

export async function copyCachedFile(cached, output) {
  await copyFile(cached.path, output);
  return cached.bytes;
}

async function prune(directory, protectedPath) {
  const entries = [];
  for (const name of await readdir(directory)) {
    if (!/^[a-f0-9]{64}\.mp4$/u.test(name)) continue;
    const path = join(directory, name);
    try {
      const info = await stat(path);
      if (info.isFile()) entries.push({ path, size: info.size, mtimeMs: info.mtimeMs });
    } catch { /* Another cleanup may already have removed it. */ }
  }
  entries.sort((a, b) => a.mtimeMs - b.mtimeMs);
  let total = entries.reduce((sum, entry) => sum + entry.size, 0);
  let count = entries.length;
  for (const entry of entries) {
    if (count <= maxCacheEntries && total <= maxCacheBytes) break;
    if (entry.path === protectedPath) continue;
    try {
      await unlink(entry.path);
      total -= entry.size;
      count--;
    } catch { /* Keep the real totals when a locked file cannot be removed. */ }
  }
  return count <= maxCacheEntries && total <= maxCacheBytes;
}

export async function storeCache(directory, key, source) {
  if (!directory) return null;
  await ensureDirectory(directory);
  await cleanupTemporaries(directory);
  const path = join(directory, `${key}.mp4`);
  const temporary = join(directory, `${key}.${process.pid}.tmp`);
  try {
    await copyFile(source, temporary);
    if (!await validMp4(temporary)) throw new Error('Invalid compressed MP4');
    await rename(temporary, path);
    if (!await prune(directory, path)) {
      await unlink(path).catch(() => {});
      throw new Error('Cache capacity cleanup failed');
    }
    return { path, bytes: (await stat(path)).size };
  } finally { await unlink(temporary).catch(() => {}); }
}
