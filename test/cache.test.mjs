import assert from 'node:assert/strict';
import { mkdtemp, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { cacheKey, readCache, storeCache } from '../src/cache.mjs';

const mp4 = Buffer.alloc(16);
mp4.writeUInt32BE(16, 0);
mp4.write('ftyp', 4, 'ascii');
mp4.write('isom', 8, 'ascii');

async function fixture(t) {
  const directory = await mkdtemp(join(tmpdir(), 'wallpaper-cache-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('stores and reads a valid compressed MP4', async t => {
  const directory = await fixture(t);
  const source = join(directory, 'source.mp4');
  await writeFile(source, mp4);
  const key = cacheKey(source, await stat(source));
  const stored = await storeCache(directory, key, source);
  assert.equal(stored.bytes, mp4.length);
  const cached = await readCache(directory, key);
  assert.equal(cached.bytes, mp4.length);
  assert.equal(cached.path, join(directory, `${key}.mp4`));
});

test('rejects and removes an invalid cache entry', async t => {
  const directory = await fixture(t);
  const key = 'a'.repeat(64);
  const path = join(directory, `${key}.mp4`);
  await writeFile(path, 'not an mp4');
  assert.equal(await readCache(directory, key), null);
  await assert.rejects(stat(path));
});

test('cache key changes when source metadata changes', async t => {
  const directory = await fixture(t);
  const source = join(directory, 'source.mp4');
  await writeFile(source, mp4);
  const first = await stat(source);
  const second = await stat(source);
  second.mtimeMs += 1000;
  assert.notEqual(cacheKey(source, first), cacheKey(source, second));
  assert.notEqual(cacheKey(source, first), cacheKey(join(directory, 'other.mp4'), first));
});

test('prunes the cache to eight entries', async t => {
  const directory = await fixture(t);
  const source = join(directory, 'source.mp4');
  await writeFile(source, mp4);
  for (let index = 0; index < 9; index++) {
    const key = index.toString(16).padStart(64, '0');
    await storeCache(directory, key, source);
  }
  const files = await readdir(directory);
  assert.equal(files.filter(name => /^[a-f0-9]{64}\.mp4$/u.test(name)).length, 8);
});
