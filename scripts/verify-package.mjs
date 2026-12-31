import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lstat, mkdir, mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { packageFingerprint, packagePath, plainFile } from './fingerprint.mjs';
import { stageMarketplace } from './stage.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const pkg = JSON.parse(await readFile(join(repo, 'package.json'), 'utf8'));
assert.match(pkg.name, /^[a-z0-9][a-z0-9_-]{0,79}$/u);
const source = join(repo, 'plugins', pkg.name);
const reviewed = [
  'CHANGELOG.md', 'LICENSE', 'NOTICE.md', 'README.en.md', 'README.md', 'dfsc.plugin.json', 'step.plugin.json',
  'dist/cache.mjs', 'dist/compress.mjs', 'dist/library.mjs', 'dist/local-files.mjs', 'dist/properties.mjs',
  'dist/steam.mjs', 'dist/stellar-preview.mjs', 'dist/wallpaper-webui.mjs',
  'icon.png',
  'licenses/DFSC-LICENSE.txt', 'licenses/LUCIDE-FEATHER-LICENSE.txt', 'licenses/LUCIDE-LICENSE.txt', 'licenses/THREE-LICENSE.txt',
  'frontend/assets/brand.svg', 'frontend/assets/dragon-points.js', 'frontend/assets/fallback-portrait.jpg', 'frontend/assets/fallback.jpg',
  'frontend/gallery.css', 'frontend/gallery.js', 'frontend/index.html', 'frontend/pilot-bridge.js', 'frontend/pilot-feedback.css',
  'frontend/pilot-overlay.css', 'frontend/stellar.css', 'frontend/stellar.html', 'frontend/stellar.js', 'frontend/wallpaper.css', 'frontend/wallpaper.js',
  ...['image', 'left', 'play', 'refresh', 'restore', 'right'].map(name => `frontend/icons/${name}.svg`),
].sort();

async function inventory(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(join(directory, prefix), { withFileTypes: true })) {
    const path = packagePath(prefix + entry.name);
    if (entry.isDirectory()) files.push(...await inventory(directory, `${path}/`));
    else {
      assert.ok(entry.isFile(), `Not a regular file: ${path}`);
      const { size } = await lstat(join(directory, path));
      assert.ok(size > 0 && size <= 8 * 1024 * 1024, `Invalid release file size: ${path}`);
      files.push(path);
    }
  }
  return files.sort();
}

const verify = join(repo, '.verify');
await mkdir(verify, { recursive: true });
const temporary = await mkdtemp(join(verify, 'release-'));
try {
  const fresh = await stageMarketplace(temporary);
  assert.deepEqual(await inventory(fresh.source), reviewed, 'Unreviewed build inventory');
  assert.deepEqual(await inventory(source), reviewed, 'Unreviewed or missing release files. Run npm run build.');
  let bytes = 0;
  for (const path of reviewed) {
    const limit = path === 'icon.png' ? 128 * 1024 : 8 * 1024 * 1024;
    const expected = await plainFile(fresh.source, path, limit);
    const actual = await plainFile(source, path, limit);
    assert.ok(expected.equals(actual), `Release differs from a clean build: ${path}`);
    bytes += actual.length;
    if (!path.endsWith('.jpg')) assert.ok(!/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:gh[pousr]_|github_pat_)[a-zA-Z0-9_]{24,}/u
      .test(actual.toString('utf8')), `Check ${path} for private material`);
  }
  assert.ok(bytes <= 32 * 1024 * 1024, 'Plugin exceeds the marketplace size limit');
  assert.ok((await readFile(join(repo, '.step-plugin', 'marketplace.json')))
    .equals(await readFile(join(temporary, '.step-plugin', 'marketplace.json'))), 'Local marketplace differs from a clean build');
  const fingerprint = await packageFingerprint(source);
  assert.equal(fingerprint, fresh.fingerprint);
  const report = { status: 'passed', id: pkg.name, version: pkg.version, files: reviewed.length, bytes, fingerprint };
  if (process.argv.includes('--zip')) {
    const output = execFileSync(process.env.PYTHON ?? 'python', [join(repo, 'scripts', 'package.py'), source, ...reviewed],
      { encoding: 'utf8', windowsHide: true });
    const archive = JSON.parse(output);
    report.archive = relative(repo, archive.path).split(sep).join('/');
    report.archiveBytes = archive.bytes;
    report.sha256 = archive.sha256;
  }
  console.log(JSON.stringify(report, null, 2));
} finally { await rm(temporary, { recursive: true, force: true }); }
