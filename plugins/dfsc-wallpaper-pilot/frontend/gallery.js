const $ = id => document.getElementById(id);
const bridge = window.dfscFrontend?.wallpaperPilot;
const feedback = $('feedback'), results = $('results'), image = $('image'), placeholder = $('placeholder');
const scan = $('scan'), apply = $('apply'), restore = $('restore'), live = $('live');
const query = $('query'), filter = $('filter');
const progress = $('progress'), progressFill = $('progress-fill'), progressLabel = $('progress-label');
const progressValue = $('progress-value'), progressTrack = $('progress-track');
const perPage = 12;
const maxBackgroundBytes = 256 * 1024 * 1024;
const formatBytes = bytes => bytes == null ? '' : bytes >= 1048576
  ? `${(bytes / 1048576).toFixed(1)} MiB` : `${Math.ceil(bytes / 1024)} KiB`;
const oversized = item => item?.background === 'video' && item.backgroundBytes > (item.backgroundLimit ?? maxBackgroundBytes);
let language = 'en', catalog, selected, status = {}, page = 0;
let pending = false, reading = false, selectionRevision = 0;
const t = (en, zh) => language === 'zh' ? zh : en;
const buttonText = (button, name) => { button.querySelector('span').textContent = name; };
const type = item => ({
  scene: t('Scene', '\u573a\u666f'), web: t('Web', '\u7f51\u9875'), video: t('Video', '\u89c6\u9891'),
  image: t('Image', '\u56fe\u7247'), unknown: t('Other', '\u5176\u4ed6'),
})[item.kind] ?? t('Other', '\u5176\u4ed6');
const source = item => item.source === 'local' ? t('Local project', '\u672c\u5730\u9879\u76ee') : t('Workshop', '\u521b\u610f\u5de5\u574a');
const stageLabel = stage => ({
  starting: t('Preparing compression', '\u51c6\u5907\u538b\u7f29'),
  probing: t('Reading video information', '\u8bfb\u53d6\u89c6\u9891\u4fe1\u606f'),
  encoding: t('Compressing MP4', '\u6b63\u5728\u538b\u7f29 MP4'),
  finalizing: t('Creating temporary file', '\u751f\u6210\u4e34\u65f6\u6587\u4ef6'),
  cached: t('Using compressed cache', '\u4f7f\u7528\u538b\u7f29\u7f13\u5b58'),
  done: t('Compression complete', '\u538b\u7f29\u5b8c\u6210'),
  failed: t('Compression failed', '\u538b\u7f29\u5931\u8d25'),
})[stage] ?? t('Working', '\u5904\u7406\u4e2d');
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
  progressFill.style.width = `${percent}%`;
  progressFill.style.minWidth = percent > 0 ? '6px' : '0';
  progressTrack.setAttribute('aria-valuenow', String(percent));
  progressTrack.setAttribute('aria-valuetext', stageLabel(update.stage));
  progressLabel.textContent = stageLabel(update.stage);
  progressValue.textContent = value > 0 ? `${percent}%` : '';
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
}

function localize() {
  document.documentElement.lang = language;
  buttonText(scan, t('Scan library', '\u626b\u63cf\u58c1\u7eb8\u5e93'));
  buttonText(live, t('Live preview', '\u52a8\u6001\u9884\u89c8'));
  buttonText(restore, t('Restore prior background', '\u6062\u590d\u539f\u80cc\u666f'));
  query.placeholder = t('Search wallpapers', '\u641c\u7d22\u58c1\u7eb8');
  query.setAttribute('aria-label', query.placeholder);
  filter.setAttribute('aria-label', t('Library filter', '\u58c1\u7eb8\u7b5b\u9009'));
  [t('All wallpapers', '\u5168\u90e8\u58c1\u7eb8'), t('Local projects', '\u672c\u5730\u9879\u76ee'),
    t('Workshop', '\u521b\u610f\u5de5\u574a'), t('MP4 backgrounds', 'MP4 \u80cc\u666f'),
    t('Static covers', '\u9759\u6001\u5c01\u9762')]
    .forEach((label, index) => { filter.options[index].textContent = label; });
  $('library').setAttribute('aria-label', t('Wallpaper library', '\u58c1\u7eb8\u5e93'));
  $('pages').setAttribute('aria-label', t('Library pages', '\u58c1\u7eb8\u9875\u7801'));
  for (const [id, label] of [['previous', t('Previous page', '\u4e0a\u4e00\u9875')], ['next', t('Next page', '\u4e0b\u4e00\u9875')]]) {
    $(id).title = label;
    $(id).setAttribute('aria-label', label);
  }
}

function controls() {
  scan.disabled = !bridge || pending || reading;
  query.disabled = filter.disabled = !catalog || pending;
  results.setAttribute('aria-busy', String(pending));
  for (const button of results.querySelectorAll('button')) button.disabled = pending;
  const needsCompression = oversized(selected);
  apply.hidden = !selected?.background;
  apply.disabled = pending || reading || status.compatible === false || (selected?.background !== 'video' && image.hidden);
  apply.textContent = selected?.background === 'video' ? t('Apply MP4', '\u5e94\u7528 MP4')
    : selected?.background === 'image' ? t('Apply original image', '\u5e94\u7528\u539f\u56fe')
      : t('Apply static cover', '\u5e94\u7528\u9759\u6001\u5c01\u9762');
  live.hidden = !selected?.stellar || pending;
  if (selected?.stellar) live.href = `stellar.html?id=${encodeURIComponent(selected.id)}`;
  restore.hidden = !status.activeId;
  restore.disabled = pending;
  $('selection-status').textContent = needsCompression
    ? t(`This MP4 is ${formatBytes(selected.backgroundBytes)}. A cached compressed copy will be reused when available; otherwise a temporary copy will be created to fit 256 MiB.`, `\u6b64 MP4 \u4e3a ${formatBytes(selected.backgroundBytes)}\u3002\u5c06\u4f18\u5148\u590d\u7528\u538b\u7f29\u7f13\u5b58\uff1b\u672a\u547d\u4e2d\u65f6\u4f1a\u5148\u538b\u7f29\u4e3a\u9650\u5236\u5185\u7684\u4e34\u65f6\u6587\u4ef6\u3002`)
    : status.activeId && status.compatible === false
    ? t('Theme background is active', '\u6b63\u5728\u4f7f\u7528\u4e3b\u9898\u80cc\u666f')
    : status.activeId ? status.videoFailed ? t('Video could not play', '\u89c6\u9891\u65e0\u6cd5\u64ad\u653e')
      : t('Wallpaper Engine background active', '\u5c0f\u7ea2\u8f66\u80cc\u666f\u751f\u6548\u4e2d')
    : selected?.background && status.compatible === false
      ? t('This theme keeps its own background', '\u5f53\u524d\u4e3b\u9898\u4fdd\u7559\u81ea\u5df1\u7684\u80cc\u666f') : '';
}

function renderList() {
  const term = query.value.trim().toLocaleLowerCase();
  const items = (catalog?.items ?? []).filter(item =>
    (!term || item.title.toLocaleLowerCase().includes(term))
    && (filter.value === 'all' || (filter.value === 'static' ? item.background === 'cover'
      : filter.value === 'video' ? item.background === 'video' : item.source === filter.value)));
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  page = Math.min(pages - 1, Math.max(0, page));
  results.replaceChildren();
  $('count').textContent = catalog ? t(`${items.length} ${items.length === 1 ? 'wallpaper' : 'wallpapers'}`, `${items.length} \u5f20\u58c1\u7eb8`) : '';
  for (const item of items.slice(page * perPage, (page + 1) * perPage)) {
    const row = document.createElement('li'), label = document.createElement('strong');
    const button = document.createElement('button'), meta = document.createElement('small'), badge = document.createElement('em');
    button.type = 'button';
    button.disabled = pending;
    button.className = 'wallpaper';
    button.dataset.id = item.id;
    button.setAttribute('aria-pressed', String(selected?.id === item.id));
    label.textContent = label.title = item.title;
    meta.textContent = `${source(item)} / ${type(item)}`;
    badge.textContent = item.id === status.activeId ? t('Active', '\u751f\u6548')
      : item.stellar ? t('Live', '\u52a8\u6001') : item.background === 'video' ? oversized(item) ? t('MP4 >256 MiB', 'MP4 >256 MiB') : 'MP4'
        : item.background === 'image' ? t('Image', '\u539f\u56fe')
          : item.background === 'cover' ? t('Cover', '\u5c01\u9762') : '';
    button.append(label, badge, meta);
    button.addEventListener('click', () => void select(item));
    row.append(button);
    results.append(row);
  }
  if (catalog && !items.length) {
    const none = document.createElement('li');
    none.textContent = term || filter.value !== 'all' ? t('No matching wallpapers', '\u65e0\u5339\u914d\u58c1\u7eb8') : t('No wallpapers', '\u65e0\u58c1\u7eb8');
    results.append(none);
  }
  $('pages').hidden = pages === 1;
  $('page').value = `${page + 1} / ${pages}`;
  $('previous').disabled = !page;
  $('next').disabled = page + 1 >= pages;
}

function blank(message) {
  image.hidden = true;
  image.removeAttribute('src');
  placeholder.hidden = false;
  placeholder.querySelector('span').textContent = message;
}

async function select(item) {
  if (pending || reading) return;
  const revision = ++selectionRevision;
  selected = item;
  for (const row of results.querySelectorAll('button')) row.setAttribute('aria-pressed', String(item?.id === row.dataset.id));
  $('selected-title').textContent = item?.title ?? t('Preview', '\u9884\u89c8');
  const mode = item?.background === 'video'
    ? `${item.preview ? t('MP4 / Thumbnail', 'MP4 / \u7f29\u7565\u56fe') : 'MP4'}${item.backgroundBytes ? ` / ${formatBytes(item.backgroundBytes)}` : ''}`
    : item?.background === 'cover' ? t('Static cover only', '\u4ec5\u9759\u6001\u5c01\u9762')
      : item?.background === 'image' ? t('Original image', '\u539f\u56fe') : '';
  $('selected-meta').textContent = item ? [source(item), type(item), mode].filter(Boolean).join(' / ') : '';
  const unavailable = t('Preview unavailable', '\u9884\u89c8\u4e0d\u53ef\u7528');
  blank(item ? (item.preview ? t('Loading preview\u2026', '\u6b63\u5728\u52a0\u8f7d\u9884\u89c8\u2026') : unavailable)
    : t('No wallpaper selected', '\u672a\u9009\u62e9\u58c1\u7eb8'));
  reading = Boolean(item?.preview);
  controls();
  if (!reading) return;
  try {
    const preview = await bridge('preview', item.id);
    if (revision !== selectionRevision) return;
    image.src = preview.dataUrl;
    await image.decode();
    if (revision !== selectionRevision) return;
    image.hidden = false;
    placeholder.hidden = true;
  } catch { if (revision === selectionRevision) blank(unavailable); }
  finally { if (revision === selectionRevision) { reading = false; controls(); } }
}

function showCatalog(next) {
  catalog = next;
  const notes = [];
  if (next.status !== 'ready') notes.push(next.status === 'steam-not-found'
    ? t('Steam was not found.', '\u672a\u627e\u5230 Steam\u3002')
    : t('Wallpaper Engine library was not found.', '\u672a\u627e\u5230\u5c0f\u7ea2\u8f66\u58c1\u7eb8\u5e93\u3002'));
  if (next.truncated || next.unreadableRoots) notes.push(t('Some library entries are unavailable.', '\u90e8\u5206\u58c1\u7eb8\u65e0\u6cd5\u8bfb\u53d6\u3002'));
  feedback.textContent = notes.join(' ');
  if (!notes.length) delete feedback.dataset.state;
  renderList();
  const wanted = new URLSearchParams(location.search).get('selected') ?? selected?.id;
  const item = next.items.find(item => item.id === wanted);
  if (item && !query.value && filter.value === 'all') {
    page = Math.floor(next.items.indexOf(item) / perPage);
    renderList();
  }
  void select(item);
}

scan.addEventListener('click', async () => {
  pending = true; controls();
  setFeedback('loading', t('Scanning library\u2026', '\u6b63\u5728\u626b\u63cf\u58c1\u7eb8\u5e93\u2026'));
  try {
    const next = await bridge('catalog');
    pending = false;
    showCatalog(next);
  } catch { setFeedback('error', t('Could not scan the library.', '\u65e0\u6cd5\u626b\u63cf\u58c1\u7eb8\u5e93\u3002')); }
  finally { pending = false; controls(); }
});

async function change(action) {
  pending = true; controls();
  hideProgress();
  const compressing = action === 'apply' && oversized(selected);
  setFeedback(compressing ? 'loading' : '', compressing ? t('Preparing MP4\u2026', '\u6b63\u5728\u51c6\u5907 MP4\u2026') : '');
  const focused = document.activeElement;
  try {
    status = await bridge(action, action === 'apply' ? selected.id : undefined, showProgress);
    if (action === 'apply' && status.compression)
      setFeedback('success', status.compression.cached
        ? t(`Using cached copy (${formatBytes(status.compression.offerBytes)}).`, `\u5df2\u4f7f\u7528\u538b\u7f29\u7f13\u5b58\uff08${formatBytes(status.compression.offerBytes)}\uff09\u3002`)
        : t(`Compressed to ${formatBytes(status.compression.offerBytes)}.`, `\u5df2\u538b\u7f29\u5230 ${formatBytes(status.compression.offerBytes)}\u3002`));
    else setFeedback('', '');
    renderList();
  } catch (error) {
    const code = error.code ?? '';
    const known = /FFMPEG|COMPRESS|SOURCE_CHANGED|OUTPUT_TOO_LARGE|PREPARE_FAILED|CANCELLED|INVALID_VIDEO|BACKGROUND_UNAVAILABLE|256 MiB/i.test(code + ' ' + error.message);
    setFeedback('error', known ? error.message : t('Could not switch backgrounds. The prior source was kept.', '\u65e0\u6cd5\u5207\u6362\u80cc\u666f\uff0c\u5df2\u4fdd\u7559\u539f\u80cc\u666f\u3002'));
  } finally {
    hideProgress();
    pending = false;
    controls();
    if (focused === restore && restore.hidden && document.activeElement === document.body) (apply.hidden ? scan : apply).focus();
  }
}
apply.addEventListener('click', () => void change('apply'));
restore.addEventListener('click', () => void change('restore'));
query.addEventListener('input', () => { page = 0; renderList(); });
filter.addEventListener('change', () => { page = 0; renderList(); });
$('previous').addEventListener('click', () => { page--; renderList(); if ($('previous').disabled) $('next').focus(); });
$('next').addEventListener('click', () => { page++; renderList(); if ($('next').disabled) $('previous').focus(); });

async function start() {
  try {
    status = await bridge('status');
    language = status.language;
    localize();
    const cached = await bridge('cached');
    if (cached) showCatalog(cached);
    else await select(undefined);
  } catch {
    feedback.textContent = 'Wallpaper pilot unavailable';
    scan.disabled = true;
  }
}
async function refreshStatus() {
  if (!bridge || pending) return;
  try {
    const next = await bridge('status');
    if (!pending && (next.activeId !== status.activeId || next.compatible !== status.compatible || next.videoFailed !== status.videoFailed)) {
      const previous = status.activeId;
      status = next;
      if (previous !== next.activeId) renderList();
      controls();
    }
  } catch { /* The client may be closing. */ }
}
window.addEventListener('focus', () => void refreshStatus());
setInterval(() => { if (!document.hidden) void refreshStatus(); }, 1000);
void start();
