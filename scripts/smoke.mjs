import { parseArgs } from 'node:util';
import { scanWallpaperLibrary } from '../src/library.mjs';

try {
  const { values } = parseArgs({ options: { 'steam-root': { type: 'string' } } });
  const catalog = await scanWallpaperLibrary({ steamRoot: values['steam-root'] });
  const counts = values => values.reduce((counts, key) => ({ ...counts, [key]: (counts[key] ?? 0) + 1 }), {});
  const verified = {};
  for (const [role, accept] of [
    ['preview', item => !!item.preview],
    ['background', item => item.background?.mode === 'cover'],
    ['background', item => item.background?.mode === 'video'],
  ]) {
    const item = catalog.items.find(accept);
    if (!item) continue;
    const asset = await catalog.openAsset(item.id, role);
    if (asset) {
      try {
        const { bytesRead } = await asset.handle.read(Buffer.alloc(12), 0, 12, 0);
        if (bytesRead) verified[role === 'preview' ? role : item.background.mode] = asset.mime;
        else process.exitCode = 1;
      } finally {
        await asset.handle.close();
      }
    } else {
      process.exitCode = 1;
    }
  }
  console.log(JSON.stringify({
    status: catalog.status,
    projects: catalog.items.length,
    sources: counts(catalog.items.map(item => item.source)),
    kinds: counts(catalog.items.map(item => item.kind)),
    previews: counts(catalog.items.map(item => item.preview?.mime ?? 'unavailable')),
    backgrounds: counts(catalog.items.map(item => item.background?.mode ?? 'unavailable')),
    verified,
    truncated: catalog.truncated,
    unreadableRoots: catalog.unreadableRoots,
  }, null, 2));
  if (catalog.status !== 'ready' || catalog.unreadableRoots) process.exitCode = 1;
} catch {
  console.error('Wallpaper Engine library scan failed. Pass an absolute --steam-root or use Windows Steam discovery.');
  process.exitCode = 1;
}
