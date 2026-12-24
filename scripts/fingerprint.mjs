import { createHash } from 'node:crypto';
import { lstat, open, readdir, realpath } from 'node:fs/promises';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

export class PluginFileError extends Error {
  constructor(code) { super(`capability:${code}`); this.code = code; }
}

export function packagePath(value) {
  if (typeof value !== 'string' || !value || value.length > 256 || /[:\\\0?#]/u.test(value)
    || isAbsolute(value) || value.split('/').some(part => !part || part === '.' || part === '..'))
    throw new PluginFileError('invalid-path');
  return value;
}

const same = (a, b) => a.dev === b.dev && a.ino === b.ino && a.size === b.size && a.mtimeMs === b.mtimeMs;

export async function plainFile(root, path, limit = 65536) {
  const base = resolve(root), target = resolve(base, packagePath(path));
  const canonicalBase = await realpath(base);
  if (resolve(canonicalBase) !== base) throw new PluginFileError('invalid-path');
  const rel = relative(base, target);
  if (!rel || rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) throw new PluginFileError('invalid-path');
  let current = base;
  if (!(await lstat(base)).isDirectory() || (await lstat(base)).isSymbolicLink()) throw new PluginFileError('invalid-path');
  for (const part of rel.split(sep)) {
    current = join(current, part);
    if ((await lstat(current)).isSymbolicLink()) throw new PluginFileError('invalid-path');
  }
  const before = await lstat(target);
  const canonical = await realpath(target);
  if (resolve(canonical) !== target || !before.isFile() || before.size > limit) throw new PluginFileError('too-large');
  const handle = await open(target, 'r');
  try {
    if (!same(before, await handle.stat())) throw new PluginFileError('stale');
    const bytes = Buffer.alloc(before.size + 1);
    const { bytesRead } = await handle.read(bytes, 0, bytes.length, 0);
    if (bytesRead !== before.size || !same(before, await handle.stat())
      || !same(before, await lstat(target)) || await realpath(target) !== canonical
      || await realpath(base) !== canonicalBase) throw new PluginFileError('stale');
    current = base;
    if ((await lstat(current)).isSymbolicLink()) throw new PluginFileError('invalid-path');
    for (const part of rel.split(sep)) {
      current = join(current, part);
      if ((await lstat(current)).isSymbolicLink()) throw new PluginFileError('invalid-path');
    }
    return bytes.subarray(0, bytesRead);
  } finally { await handle.close(); }
}

export async function packageFingerprint(root) {
  root = resolve(root);
  const hash = createHash('sha256');
  const files = [];
  let entries = 0, bytes = 0;
  async function visit(path = '') {
    const directory = path ? join(root, path) : root;
    if ((await lstat(directory)).isSymbolicLink()) throw new PluginFileError('invalid-path');
    for (const entry of (await readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
      if (++entries > 10000) throw new PluginFileError('too-large');
      const child = path ? `${path}/${entry.name}` : entry.name;
      packagePath(child);
      if (entry.isSymbolicLink()) throw new PluginFileError('invalid-path');
      if (entry.isDirectory()) await visit(child);
      else {
        const info = await lstat(join(root, child));
        if (info.isSymbolicLink()) throw new PluginFileError('invalid-path');
        if (!info.isFile() || info.size > 128 * 1024 * 1024 || (bytes += info.size) > 128 * 1024 * 1024)
          throw new PluginFileError('too-large');
        files.push({ path: child, size: info.size });
      }
    }
  }
  await visit();
  for (let index = 0; index < files.length; index += 8) {
    const batch = files.slice(index, index + 8);
    const results = await Promise.allSettled(batch.map(file => plainFile(root, file.path, file.size)));
    for (let offset = 0; offset < results.length; offset++) {
      const result = results[offset];
      if (result.status === 'rejected') throw result.reason;
      const { path } = batch[offset];
      hash.update(JSON.stringify([path, result.value.length])).update(result.value);
    }
  }
  return hash.digest('hex');
}
