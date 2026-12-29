import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { packageFingerprint } from './fingerprint.mjs';

const pluginId = 'dfsc-wallpaper-pilot';
const pluginName = 'Wallpaper Engine Pilot';
const marketName = 'wallpaper-pilot-local';
const repo = fileURLToPath(new URL('../', import.meta.url));
const outIndex = process.argv.indexOf('--out');
if (outIndex >= 0 && !process.argv[outIndex + 1]) throw new Error('--out requires a directory');
const sourceMarket = outIndex >= 0 ? resolve(process.argv[outIndex + 1]) : join(repo, 'marketplace');
const oldPlugin = join(repo, 'vendor', 'legacy-frontend');
const backend = join(repo, 'src');
const adapter = join(repo, 'src');
const packageInfo = JSON.parse(await readFile(join(repo, 'package.json'), 'utf8'));
const json = (path, value) => writeFile(path, `${JSON.stringify(value, null, 2)}\n`);
const digest = bytes => createHash('sha256').update(bytes).digest('hex');

const expected = new Map([
  ['wallpaper.js', '810ab9886a2a43f17d979e0270730d3b2dabf65c65f00b6b6dec9ae6b241f2f8'],
  ['wallpaper.css', '111fb3d054356f174fa350aa233219fe2904b4882952edd611895ea7504acb38'],
  ['assets/dragon-points.js', '80123f9b1bfe7e824fa38973b9c393581992d1fdbc3c11ced07d66226aa1ddbf'],
  ['assets/brand.svg', 'a2c3ac8b06f67f1918029ab9ed5fa01ceb82ba9a545c9f50222b068aec19cf3c'],
  ['assets/fallback.jpg', '6539b7888fe17ecffebe5d0fa471bbdef7424dfec65e6d68d8ae682d45588117'],
  ['assets/fallback-portrait.jpg', '9dd3fe5e12ae42dd2fe3106c712e5477f54b03cd8eefc387b0f443b2804c5a4d'],
]);
for (const [file, hash] of expected) {
  const bytes = await readFile(join(oldPlugin, file));
  assert.equal(digest(bytes), hash, `Unverified legacy asset: ${file}`);
}

const source = join(sourceMarket, pluginId);
await mkdir(sourceMarket, { recursive: true });
await mkdir(join(sourceMarket, '.step-plugin'), { recursive: true });
await rm(source, { recursive: true, force: true });
await cp(oldPlugin, join(source, 'frontend'), { recursive: true });
await cp(join(repo, 'vendor', 'licenses'), join(source, 'licenses'), { recursive: true });
await mkdir(join(source, 'dist'), { recursive: true });
for (const file of ['local-files.mjs', 'properties.mjs', 'steam.mjs'])
  await cp(join(backend, file), join(source, 'dist', file));
for (const file of ['library.mjs', 'stellar-preview.mjs', 'compress.mjs', 'cache.mjs'])
  await cp(join(adapter, file), join(source, 'dist', file));
await cp(join(adapter, 'webui.mjs'), join(source, 'dist', 'wallpaper-webui.mjs'));
await cp(join(adapter, 'pilot-bridge.js'), join(source, 'frontend', 'pilot-bridge.js'));
await cp(join(adapter, 'pilot-overlay.css'), join(source, 'frontend', 'pilot-overlay.css'));
await cp(join(adapter, 'pilot-feedback.css'), join(source, 'frontend', 'pilot-feedback.css'));

const gallery = join(source, 'frontend', 'gallery.js');
let script = await readFile(gallery, 'utf8');
const patch = (from, to) => {
  assert.ok(script.includes(from), `Missing gallery patch target: ${from}`);
  script = script.replace(from, to);
};
patch('const perPage = 12;', `const perPage = 12;
const maxBackgroundBytes = 256 * 1024 * 1024;
const formatBytes = bytes => bytes == null ? '' : bytes >= 1048576
  ? \`\${(bytes / 1048576).toFixed(1)} MiB\` : \`\${Math.ceil(bytes / 1024)} KiB\`;
const oversized = item => item?.background === 'video' && item.backgroundBytes > (item.backgroundLimit ?? maxBackgroundBytes);`);
patch(`const query = $('query'), filter = $('filter');`, `const query = $('query'), filter = $('filter');
const progress = $('progress'), progressFill = $('progress-fill'), progressLabel = $('progress-label');
const progressValue = $('progress-value'), progressTrack = $('progress-track');`);
patch(`const source = item => item.source === 'local' ? t('Local project', '\\u672c\\u5730\\u9879\\u76ee') : t('Workshop', '\\u521b\\u610f\\u5de5\\u574a');`, `const source = item => item.source === 'local' ? t('Local project', '\\u672c\\u5730\\u9879\\u76ee') : t('Workshop', '\\u521b\\u610f\\u5de5\\u574a');
const stageLabel = stage => ({
  starting: t('Preparing compression', '\\u51c6\\u5907\\u538b\\u7f29'),
  probing: t('Reading video information', '\\u8bfb\\u53d6\\u89c6\\u9891\\u4fe1\\u606f'),
  encoding: t('Compressing MP4', '\\u6b63\\u5728\\u538b\\u7f29 MP4'),
  finalizing: t('Creating temporary file', '\\u751f\\u6210\\u4e34\\u65f6\\u6587\\u4ef6'),
  cached: t('Using compressed cache', '\\u4f7f\\u7528\\u538b\\u7f29\\u7f13\\u5b58'),
  done: t('Compression complete', '\\u538b\\u7f29\\u5b8c\\u6210'),
  failed: t('Compression failed', '\\u538b\\u7f29\\u5931\\u8d25'),
})[stage] ?? t('Working', '\\u5904\\u7406\\u4e2d');
function setFeedback(state, message) {
  if (state) feedback.dataset.state = state;
  else delete feedback.dataset.state;
  feedback.textContent = message;
}
function showProgress(update) {
  const value = Number.isFinite(update.progress) ? Math.max(0, Math.min(1, update.progress)) : 0;
  const percent = Math.round(value * 100);
  progress.hidden = false;
  progress.dataset.indeterminate = String(value <= 0);
  progressFill.style.width = \`\${percent}%\`;
  progressFill.style.minWidth = percent > 0 ? '6px' : '0';
  progressTrack.setAttribute('aria-valuenow', String(percent));
  progressTrack.setAttribute('aria-valuetext', stageLabel(update.stage));
  progressLabel.textContent = stageLabel(update.stage);
  progressValue.textContent = value > 0 ? \`\${percent}%\` : '';
  setFeedback('loading', progressLabel.textContent);
}
function hideProgress() {
  progress.hidden = true;
  delete progress.dataset.indeterminate;
  progressFill.style.width = '0%';
  progressFill.style.minWidth = '0';
  progressTrack.setAttribute('aria-valuenow', '0');
  progressLabel.textContent = '';
  progressValue.textContent = '';
}`);
patch(`  query.disabled = filter.disabled = !catalog || pending;`, `  query.disabled = filter.disabled = !catalog || pending;
  results.setAttribute('aria-busy', String(pending));
  for (const button of results.querySelectorAll('button')) button.disabled = pending;`);
patch(`    button.type = 'button';`, `    button.type = 'button';
    button.disabled = pending;`);
patch(`  apply.hidden = !selected?.background;
  apply.disabled = pending || reading || status.compatible === false || (selected?.background !== 'video' && image.hidden);
  apply.textContent = selected?.background === 'video' ? t('Apply MP4', '\\u5e94\\u7528 MP4')`, `  const needsCompression = oversized(selected);
  apply.hidden = !selected?.background;
  apply.disabled = pending || reading || status.compatible === false || (selected?.background !== 'video' && image.hidden);
  apply.textContent = selected?.background === 'video' ? t('Apply MP4', '\\u5e94\\u7528 MP4')`);
patch(`  $('selection-status').textContent = status.activeId && status.compatible === false`, `  $('selection-status').textContent = needsCompression
    ? t(\`This MP4 is \${formatBytes(selected.backgroundBytes)}. A cached compressed copy will be reused when available; otherwise a temporary copy will be created to fit 256 MiB.\`, \`\\u6b64 MP4 \\u4e3a \${formatBytes(selected.backgroundBytes)}\\u3002\\u5c06\\u4f18\\u5148\\u590d\\u7528\\u538b\\u7f29\\u7f13\\u5b58\\uff1b\\u672a\\u547d\\u4e2d\\u65f6\\u4f1a\\u5148\\u538b\\u7f29\\u4e3a\\u9650\\u5236\\u5185\\u7684\\u4e34\\u65f6\\u6587\\u4ef6\\u3002\`)
    : status.activeId && status.compatible === false`);
patch(`: item.stellar ? t('Live', '\\u52a8\\u6001') : item.background === 'video' ? 'MP4'`, `: item.stellar ? t('Live', '\\u52a8\\u6001') : item.background === 'video' ? oversized(item) ? t('MP4 >256 MiB', 'MP4 >256 MiB') : 'MP4'`);
patch(`  const mode = item?.background === 'video' ? item.preview ? t('MP4 / Thumbnail', 'MP4 / \\u7f29\\u7565\\u56fe') : 'MP4'`, `  const mode = item?.background === 'video'
    ? \`\${item.preview ? t('MP4 / Thumbnail', 'MP4 / \\u7f29\\u7565\\u56fe') : 'MP4'}\${item.backgroundBytes ? \` / \${formatBytes(item.backgroundBytes)}\` : ''}\``);
patch(`  feedback.textContent = notes.join(' ');`, `  feedback.textContent = notes.join(' ');
  if (!notes.length) delete feedback.dataset.state;`);
patch(`  feedback.textContent = t('Scanning library\\u2026', '\\u6b63\\u5728\\u626b\\u63cf\\u58c1\\u7eb8\\u5e93\\u2026');`, `  setFeedback('loading', t('Scanning library\\u2026', '\\u6b63\\u5728\\u626b\\u63cf\\u58c1\\u7eb8\\u5e93\\u2026'));`);
patch(`  } catch { feedback.textContent = t('Could not scan the library.', '\\u65e0\\u6cd5\\u626b\\u63cf\\u58c1\\u7eb8\\u5e93\\u3002'); }`, `  } catch { setFeedback('error', t('Could not scan the library.', '\\u65e0\\u6cd5\\u626b\\u63cf\\u58c1\\u7eb8\\u5e93\\u3002')); }`);
patch(`async function change(action) {
  pending = true; controls();
  feedback.textContent = '';
  const focused = document.activeElement;
  try {
    status = await bridge(action, action === 'apply' ? selected.id : undefined);
    renderList();
  } catch {
    feedback.textContent = t('Could not switch backgrounds. The prior source was kept.', '\\u65e0\\u6cd5\\u5207\\u6362\\u80cc\\u666f\\uff0c\\u5df2\\u4fdd\\u7559\\u539f\\u80cc\\u666f\\u3002');
  } finally {
    pending = false;
    controls();
    if (focused === restore && restore.hidden && document.activeElement === document.body) (apply.hidden ? scan : apply).focus();
  }
}`, `async function change(action) {
  pending = true; controls();
  hideProgress();
  const compressing = action === 'apply' && oversized(selected);
  setFeedback(compressing ? 'loading' : '', compressing ? t('Preparing MP4\\u2026', '\\u6b63\\u5728\\u51c6\\u5907 MP4\\u2026') : '');
  const focused = document.activeElement;
  try {
    status = await bridge(action, action === 'apply' ? selected.id : undefined, showProgress);
    if (action === 'apply' && status.compression)
      setFeedback('success', status.compression.cached
        ? t(\`Using cached copy (\${formatBytes(status.compression.offerBytes)}).\`, \`\\u5df2\\u4f7f\\u7528\\u538b\\u7f29\\u7f13\\u5b58\\uff08\${formatBytes(status.compression.offerBytes)}\\uff09\\u3002\`)
        : t(\`Compressed to \${formatBytes(status.compression.offerBytes)}.\`, \`\\u5df2\\u538b\\u7f29\\u5230 \${formatBytes(status.compression.offerBytes)}\\u3002\`));
    else setFeedback('', '');
    renderList();
  } catch (error) {
    const code = error.code ?? '';
    const known = /FFMPEG|COMPRESS|SOURCE_CHANGED|OUTPUT_TOO_LARGE|PREPARE_FAILED|CANCELLED|INVALID_VIDEO|BACKGROUND_UNAVAILABLE|256 MiB/i.test(code + ' ' + error.message);
    setFeedback('error', known ? error.message : t('Could not switch backgrounds. The prior source was kept.', '\\u65e0\\u6cd5\\u5207\\u6362\\u80cc\\u666f\\uff0c\\u5df2\\u4fdd\\u7559\\u539f\\u80cc\\u666f\\u3002'));
  } finally {
    hideProgress();
    pending = false;
    controls();
    if (focused === restore && restore.hidden && document.activeElement === document.body) (apply.hidden ? scan : apply).focus();
  }
}`);
await writeFile(gallery, script);

const index = join(source, 'frontend', 'index.html');
let html = await readFile(index, 'utf8');
assert.ok(!html.includes('pilot-bridge.js'));
html = html.replace('  <link rel="stylesheet" href="gallery.css">', '  <link rel="stylesheet" href="gallery.css">\n  <link rel="stylesheet" href="pilot-overlay.css">\n  <link rel="stylesheet" href="pilot-feedback.css">');
html = html.replace('  <div class="feedback" role="status" id="feedback"></div>', `  <div class="feedback" role="status" id="feedback"></div>
  <div class="progress" id="progress" hidden>
    <div class="progress-head"><span id="progress-label" aria-live="polite"></span><span id="progress-value"></span></div>
    <div class="progress-track" id="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="progress-fill"></div></div>
  </div>`);
html = html.replace('  <script src="gallery.js" defer></script>', '  <script src="pilot-bridge.js"></script>\n  <script src="gallery.js" defer></script>');
await writeFile(index, html);
const stellar = join(source, 'frontend', 'stellar.html');
html = await readFile(stellar, 'utf8');
assert.ok(!html.includes('pilot-bridge.js'));
html = html.replace('  <script src="stellar.js"></script>', '  <script src="pilot-bridge.js"></script>\n  <script src="stellar.js"></script>');
await writeFile(stellar, html);

await json(join(source, 'step.plugin.json'), {
  id: pluginId,
  name: pluginName,
  description: 'Local Wallpaper Engine pilot using the official DFSC background capability.',
  version: packageInfo.version,
  skills: [],
  commands: [],
  agents: [],
  mcpServers: {},
});
await json(join(source, 'dfsc.plugin.json'), {
  schemaVersion: 1,
  categories: ['themes'],
  documentation: { readme: 'README.md' },
  requirements: {
    external: [
      { name: 'Wallpaper Engine library', description: 'Uses the local Windows Steam library. Does not need a running Wallpaper Engine process.' },
      { name: 'FFmpeg', description: 'Required only when an MP4 larger than 256 MiB is explicitly compressed before applying.', optional: true },
    ],
  },
  webui: {
    port: 47662,
    path: '/',
    guide: 'README.md',
    auth: 'local-ticket-v1',
    managedEntry: 'dist/wallpaper-webui.mjs',
    host: { version: 1, permissions: ['appearance.background.apply'] },
  },
});
await json(join(sourceMarket, '.step-plugin', 'marketplace.json'), {
  name: marketName,
  plugins: [{ name: pluginId, source: `./${pluginId}`, description: 'Local Wallpaper Engine pilot' }],
});
await cp(join(repo, 'docs', 'plugin-readme.md'), join(source, 'README.md'));

const fingerprint = await packageFingerprint(source);
console.log(JSON.stringify({ source, marketName, fingerprint }, null, 2));
