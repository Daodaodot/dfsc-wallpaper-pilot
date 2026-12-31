import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { packageFingerprint, packagePath, plainFile } from '../scripts/fingerprint.mjs';
import { stageMarketplace } from '../scripts/stage.mjs';

const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const readJson = async path => JSON.parse(await readFile(path, 'utf8'));
async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'wallpaper-release-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  return root;
}

test('the release is a complete, self-contained DFSC marketplace entry', async t => {
  const root = await fixture(t);
  const { source, fingerprint } = await stageMarketplace(root);
  assert.equal(source, join(root, 'plugins', pkg.name));
  const catalog = await readJson(join(root, '.step-plugin', 'marketplace.json'));
  assert.equal(catalog.plugins.length, 1);
  assert.equal(catalog.plugins[0].name, pkg.name);
  assert.equal(catalog.plugins[0].source, `./plugins/${pkg.name}`);
  const step = await readJson(join(source, 'step.plugin.json'));
  const dfsc = await readJson(join(source, 'dfsc.plugin.json'));
  assert.equal(step.id, pkg.name);
  assert.equal(step.version, pkg.version);
  assert.equal(step.repository, 'https://github.com/Daodaodot/dfsc-wallpaper-pilot');
  assert.deepEqual(step.mcpServers, {});
  for (const key of ['commands', 'agents', 'skills']) assert.deepEqual(step[key], []);
  assert.ok(dfsc.authors.some(author => author.name.includes('Wallpaper Engine Pilot')));
  assert.ok(dfsc.maintainers.some(person => person.name === 'Daodaodot'));
  assert.match(dfsc.license, /MIT/);
  assert.match(dfsc.license, /ISC/);
  assert.match(dfsc.license, /artwork/i);
  assert.match(dfsc.requirements.dfsc, /2\.0\.0-preview\./);
  const { external } = dfsc.requirements;
  assert.ok(external.some(item => /Wallpaper Engine/i.test(item.name) && !item.optional));
  assert.ok(external.some(item => /FFmpeg/i.test(item.name) && item.optional && /ffprobe/i.test(item.description)));
  assert.deepEqual(dfsc.webui.host, { version: 1, permissions: ['appearance.background.apply'] });
  assert.equal(dfsc.webui.auth, 'local-ticket-v1');
  assert.equal(dfsc.webui.managedEntry, 'dist/wallpaper-webui.mjs');
  for (const file of [dfsc.webui.managedEntry, dfsc.webui.guide, dfsc.documentation.changelog,
    'LICENSE', 'NOTICE.md', 'licenses/DFSC-LICENSE.txt', 'licenses/LUCIDE-LICENSE.txt', 'licenses/THREE-LICENSE.txt'])
    assert.ok((await readFile(join(source, file))).length, `Missing or empty: ${file}`);
  for (const file of [dfsc.documentation.readme, dfsc.locales.en.documentation.readme, 'NOTICE.md']) {
    const markdown = await readFile(join(source, file), 'utf8');
    for (const [, target] of markdown.matchAll(/\]\(([^)\s#]+)(?:#[^)]*)?\)/gu)) {
      if (target.startsWith('https://')) continue;
      await plainFile(source, packagePath(target));
    }
  }
  assert.equal(fingerprint, await packageFingerprint(source));
  const repeat = await stageMarketplace(await fixture(t));
  assert.equal(repeat.fingerprint, fingerprint);
});

test('the marketplace icon is the reviewed PNG within the host limit', async t => {
  const { source } = await stageMarketplace(await fixture(t));
  const manifest = await readJson(join(source, 'step.plugin.json'));
  assert.equal(manifest.icon, 'icon.png');
  const icon = await plainFile(source, manifest.icon, 128 * 1024);
  assert.ok(icon.equals(await readFile(new URL('../vendor/pilot-icon.png', import.meta.url))));
  assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(icon.toString('ascii', 12, 16), 'IHDR');
  assert.equal(icon.readUInt32BE(16), 512);
  assert.equal(icon.readUInt32BE(20), 512);
  assert.equal(icon[25], 6, 'The icon should retain its transparent RGBA corners');
});

test('staging preserves other marketplace entries and does not replace an unrelated plugin', async t => {
  const root = await fixture(t);
  const catalog = join(root, '.step-plugin', 'marketplace.json');
  const other = { name: 'unrelated', source: './plugins/unrelated', description: 'Not ours' };
  await stageMarketplace(root);
  await writeFile(catalog, JSON.stringify({ name: 'existing', extra: true, plugins: [other] }));
  const first = await stageMarketplace(root);
  const updated = await readJson(catalog);
  assert.equal(updated.name, 'existing');
  assert.equal(updated.extra, true);
  assert.deepEqual(updated.plugins[0], other);
  assert.equal(updated.plugins.length, 2);
  assert.equal((await stageMarketplace(root)).fingerprint, first.fingerprint);
  await writeFile(join(first.source, 'step.plugin.json'), '{"id":"unrelated"}');
  await assert.rejects(stageMarketplace(root), /unrelated|Refusing/i);
  assert.equal((await readJson(join(first.source, 'step.plugin.json'))).id, 'unrelated');
});
