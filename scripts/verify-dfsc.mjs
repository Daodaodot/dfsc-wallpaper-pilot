// Windows-only, hidden packaged-host acceptance. Never use the owner's running profile.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cp, lstat, mkdir, mkdtemp, readFile, readdir, realpath, writeFile } from 'node:fs/promises';
import { createServer as createHttpServer } from 'node:http';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { packageFingerprint } from './fingerprint.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const { DFSC_DESKTOP_ROOT: dependencies, DFSC_VERIFY_EXE: executable } = process.env;
assert.ok(process.platform === 'win32' && dependencies && executable,
  'Set DFSC_DESKTOP_ROOT to the host development dependencies and DFSC_VERIFY_EXE to its packaged Windows executable');
const tools = process.env.DFSC_VERIFY_SCRIPTS ?? join(dependencies, 'scripts');
const require = createRequire(join(resolve(dependencies), 'package.json'));
const { _electron } = require('playwright');
const { mkdtemp: createProfile, removeTestProfile, retainTestProfile } = await import(pathToFileURL(join(tools, 'test-profile.mjs')));
const { launchDesktopAcceptance } = await import(pathToFileURL(join(tools, 'desktop-acceptance.mjs')));
const { closeDesktopFixtureAndWait } = await import(pathToFileURL(join(tools, 'close-desktop-fixture.mjs')));
const args = process.argv.slice(2);
assert.ok(args.every((arg, i) => ['--previous', '--compress'].includes(arg)
  || args[i - 1] === '--previous') && args.filter(arg => arg === '--previous').length <= 1
  && (!args.includes('--previous') || args[args.indexOf('--previous') + 1]), 'Usage: [--previous <plugin directory>] [--compress]');
const previous = args.includes('--previous') ? await realpath(args[args.indexOf('--previous') + 1]) : undefined;
const id = 'dfsc-wallpaper-pilot';
const source = join(repo, 'plugins', id);
const override = process.env.WALLPAPER_PILOT_ROOT;
if (override !== undefined) assert.equal(await realpath(override), await realpath(source),
  'verify:dfsc only accepts the repository release candidate checked by verify:package');
const verified = JSON.parse(execFileSync(process.execPath, [join(repo, 'scripts', 'verify-package.mjs')],
  { cwd: repo, encoding: 'utf8', windowsHide: true, timeout: 120000 }));
assert.equal(verified.status, 'passed');
assert.equal(verified.id, id);
const manifestAt = async root => JSON.parse(await readFile(join(root, 'step.plugin.json'), 'utf8'));
const manifest = await manifestAt(source);
const { webui, requirements, authors, maintainers } = JSON.parse(await readFile(join(source, 'dfsc.plugin.json'), 'utf8'));
const port = webui.port, origin = `http://127.0.0.1:${port}`;
const marketName = 'wallpaper-pilot-verification';
assert.equal(manifest.id, id);
assert.equal(manifest.repository, 'https://github.com/Daodaodot/dfsc-wallpaper-pilot');
assert.equal(manifest.icon, 'icon.png');
assert.equal(manifest.version, verified.version);
assert.deepEqual(webui.host.permissions, ['appearance.background.apply']);
const fingerprint = await packageFingerprint(source);
assert.equal(fingerprint, verified.fingerprint, 'The candidate changed after package verification');
const iconBytes = await readFile(join(source, manifest.icon));
assert.ok(iconBytes.length <= 128 * 1024, 'The icon exceeds the DFSC limit');
const iconData = `data:image/png;base64,${iconBytes.toString('base64')}`;
const release = { ...manifest, fingerprint };
const baseline = previous && { ...await manifestAt(previous), fingerprint: await packageFingerprint(previous) };
if (previous) assert.ok(baseline.id === id && baseline.version !== manifest.version, 'Expected a different release of the same plugin');
await new Promise((ready, fail) => {
  const probe = createServer();
  probe.once('error', () => fail(new Error(`Port ${port} is unavailable. Close the workbench before testing.`)));
  probe.listen(port, '127.0.0.1', () => probe.close(ready));
});

const evidenceRoot = join(repo, '.verify');
await mkdir(evidenceRoot, { recursive: true });
const output = await mkdtemp(join(evidenceRoot, 'dfsc-'));
const scratch = await realpath(await createProfile(join(tmpdir(), 'wp-dfsc-')));
const profile = join(scratch, 'user-data');
const home = join(scratch, 'home');
const temp = join(scratch, 'temp');
const workspace = join(scratch, 'workspace');
const market = join(scratch, marketName);
const stateFile = join(profile, 'custom-background', 'state.json');
const report = { status: 'failed', plugin: id, version: manifest.version, fingerprint, platform: 'win32-x64',
  icon: { bytes: iconBytes.length, width: iconBytes.readUInt32BE(16), height: iconBytes.readUInt32BE(20), surfaces: [] },
  controls: 'Isolated profile; hidden windows; native file choice, visibility and approval simulated', checks: [] };
let modelRequests = 0, pageErrors = 0;
const provider = createHttpServer((_req, res) => {
  modelRequests++;
  res.writeHead(503).end();
});
await new Promise(ready => provider.listen(0, '127.0.0.1', ready));
async function until(check, label, timeout = 30000) {
  const end = Date.now() + timeout;
  do {
    const result = await check();
    if (result) return result;
    await delay(150);
  } while (Date.now() < end);
  throw new Error(`Timed out: ${label}`);
}

let app, main, guest, mini, original, personal, installationId, launchAttempted = false, safeToRemove = false;
const state = () => main.evaluate(() => window.desktop.customBackgroundState());
async function ipc(method, ...args) {
  try { return await main.evaluate(([key, values]) => window.desktop[key](...values), [method, args]); }
  catch (error) {
    report.failedMethod = method;
    throw error;
  }
}
const installed = async () => (await ipc('capabilityCatalog')).plugins.find(item => item.id === id);
const prompts = () => app.evaluate(() => globalThis.pilotFixture.prompts);
async function allow(value) {
  assert.equal(typeof value, 'boolean');
  const actual = await app.evaluate((_electron, { next }) => {
    globalThis.pilotFixture.allow = next;
    return globalThis.pilotFixture.allow;
  }, { next: value });
  assert.equal(actual, value, 'The isolated approval mode did not change');
}
async function personalUnchanged() {
  const current = await state();
  assert.deepEqual(current.image, personal.image);
  assert.deepEqual(current.options, personal.options);
  assert.deepEqual(await readFile(stateFile), original);
}

function assertIcon(icon) {
  assert.ok(icon?.kind === 'png' && icon.dataUrl === iconData, 'DFSC must return the exact packaged PNG');
}

async function checkIconView(surface, screenshot) {
  await surface.waitFor();
  const image = surface.locator('.cap-plugin-icon[data-icon-kind="png"] img');
  const result = await image.evaluate(async (node, expected) => {
    await node.decode();
    const { width, height } = node.getBoundingClientRect();
    return { exact: node.src === expected, width: node.naturalWidth, height: node.naturalHeight, displayed: [width, height] };
  }, iconData);
  assert.ok(result.exact && result.width === 512 && result.height === 512);
  assert.ok(result.displayed.every(size => size >= 16 && size <= 512), 'The marketplace icon must be visible');
  const view = { displayed: result.displayed, screenshot: null };
  // A hidden native window may decode and lay out the icon but not expose a stable screenshot target.
  try {
    await surface.evaluate(node => node.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' }));
    const clip = await surface.boundingBox({ timeout: 5000 });
    if (clip) {
      await main.screenshot({ path: join(output, `${screenshot}.png`), clip, fullPage: true, timeout: 8000 });
      view.screenshot = `${screenshot}.png`;
    }
  } catch { /* The byte and native decode assertions above remain mandatory. */ }
  report.icon.surfaces.push(view);
}

function assertPresentation(record) {
  assert.deepEqual(record.warnings, []);
  assert.equal(record.author, authors.map(person => person.name).join(', '));
  assert.equal(record.maintainer, maintainers.map(person => person.name).join(', '));
  assert.deepEqual(record.requirements, requirements);
  assert.equal(record.documentation.readme, 'README.md');
  assert.equal(record.documentation.changelog, 'CHANGELOG.md');
  assert.equal(record.locales.en.documentation.readme, 'README.en.md');
}

async function assertInstalledBytes({ version, package: record }, expected) {
  assert.equal(record.provenance, 'recorded');
  assert.equal(version, expected.version);
  // The public package projection has an instance ID, not the receipt fingerprint.
  const runtime = join(profile, 'step-runtime');
  const { installations } = JSON.parse(await readFile(join(runtime, 'desktop-plugins', 'installations.json'), 'utf8'));
  const matches = installations.filter(item => item.id === id);
  assert.equal(matches.length, 1);
  const [receipt] = matches;
  assert.equal(receipt.state, 'installed');
  assert.equal(receipt.instance, record.installationId);
  assert.match(receipt.folder, /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,79}$/u);
  const directory = join(runtime, 'plugins', receipt.folder);
  assert.equal(await realpath(directory), directory);
  assert.equal(receipt.fingerprint, expected.fingerprint);
  assert.equal(await packageFingerprint(directory), receipt.fingerprint);
  assert.equal((await manifestAt(directory)).repository, expected.repository);
}

async function launch() {
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) =>
    /^(?:systemroot|windir|path|pathext|comspec|lang|lc_all|systemdrive|programfiles(?:\(x86\))?|programw6432|processor_architecture)$/iu.test(key)));
  Object.assign(env, { HOME: home, USERPROFILE: home, DESKTOP_TEST_USER_DATA: profile,
    LOCALAPPDATA: join(home, 'AppData', 'Local'), APPDATA: join(home, 'AppData', 'Roaming'),
    TEMP: temp, TMP: temp, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: join(home, 'gitconfig'),
    DESKTOP_TEST_NO_FOCUS: '1', DESKTOP_TEST_OFFLINE_STEP_CATALOG: '1', GIT_TERMINAL_PROMPT: '0' });
  await mkdir(env.LOCALAPPDATA, { recursive: true });
  await mkdir(env.APPDATA, { recursive: true });
  await mkdir(temp, { recursive: true });
  app = await launchDesktopAcceptance(_electron, { executablePath: await realpath(executable),
    cwd: dirname(await realpath(executable)), env, timeout: 60000,
    args: ['--disable-backgrounding-occluded-windows', '--disable-renderer-backgrounding', '--disable-background-networking',
      '--proxy-server=http://127.0.0.1:9', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'] },
    { onLaunch: () => { launchAttempted = true; } });
  const identity = await app.evaluate(({ app }) => ({ version: app.getVersion(), packaged: app.isPackaged,
    executable: process.execPath, profile: app.getPath('userData') }));
  assert.ok(identity.packaged && require('semver').satisfies(identity.version, requirements.dfsc));
  assert.equal(await realpath(identity.executable), await realpath(executable));
  assert.equal(await realpath(identity.profile), profile);
  report.host = identity.version;
  main = await app.firstWindow();
  main.setDefaultTimeout(30000);
  await main.waitForURL('**/renderer/index.html');
  await main.waitForFunction(() => globalThis.desktop?.snapshot);
  await main.evaluate(() => window.desktop.finishFirstRun('skipped'));
  await main.reload();
  await main.locator('.sidebar-settings').waitFor();
  await until(async () => {
    const { status, draftId, runtimeId, independent } = await ipc('snapshot');
    report.startup = { status, draft: Boolean(draftId), runtime: Boolean(runtimeId), independent };
    return draftId && !runtimeId;
  }, 'offline draft');
  await main.emulateMedia({ reducedMotion: 'no-preference' });
  for (const page of app.windows()) page.on('pageerror', () => { pageErrors++; });
  report.checks.push('Packaged host, isolated profile, hidden background launch and offline draft');
}

async function layout() {
  const { context } = await ipc('pluginSidebarList');
  const bounds = await main.locator('.plugin-sidebar-viewport').evaluate(view => {
    const { x, y, width, height } = view.getBoundingClientRect();
    return { x, y, width, height };
  });
  await ipc('pluginSidebarLayout', bounds, context);
}

async function openWorkbench() {
  await main.getByRole('button', { name: 'Open workbench', exact: true }).click();
  guest = await until(() => app.windows().find(page => page.url().startsWith(`${origin}/`)), 'managed workbench');
  guest.setDefaultTimeout(30000);
  guest.on('pageerror', () => { pageErrors++; });
  await layout();
  await guest.waitForFunction(() => !document.querySelector('#scan')?.disabled && window.dfscFrontend?.wallpaperPilot);
  await guest.locator('#scan').click();
  await guest.locator('#results .wallpaper').first().waitFor();
  const catalog = await guest.evaluate(() => window.dfscFrontend.wallpaperPilot('catalog'));
  assert.ok(catalog.items.every(item => item.background || item.stellar));
  assert.ok(!/"(?:directory|path|manifestRevision)":/u.test(JSON.stringify(catalog)));
  report.projects = catalog.items.length;
  return catalog.items;
}

async function select(item) {
  await guest.locator('#query').fill(item.title);
  await guest.locator('#results .wallpaper').filter({ hasText: item.title }).first().click();
  await guest.waitForFunction(id => document.querySelector('.wallpaper[aria-pressed=true]')?.dataset.id === id
    && !document.querySelector('#scan').disabled && !document.querySelector('#apply').disabled, item.id);
}

async function apply(item, compress = false) {
  const before = (await state()).plugin?.revision;
  const count = await prompts();
  // The bridge can publish 100% and hide the bar between host polls.
  const meter = compress ? await guest.evaluateHandle(() => {
    const track = document.querySelector('#progress-track');
    const progress = document.querySelector('#progress');
    const samples = [];
    const sample = () => {
      if (progress.hidden) return;
      const value = Number(track.getAttribute('aria-valuenow'));
      if (Number.isFinite(value) && samples.at(-1) !== value) samples.push(value);
    };
    const observer = new MutationObserver(sample);
    observer.observe(track, { attributeFilter: ['aria-valuenow'] });
    observer.observe(progress, { attributeFilter: ['hidden'] });
    return { samples, observer };
  }) : undefined;
  await allow(true);
  await guest.locator('#apply').click();
  let capturedProgress = false;
  const active = await until(async () => {
    if (compress && !capturedProgress) {
      const percent = Number(await guest.locator('#progress-track').getAttribute('aria-valuenow', { timeout: 500 }).catch(() => 0));
      if (percent >= 20 && percent < 80) {
        await guest.locator('#progress').screenshot({ path: join(output, 'compression-progress.png') });
        capturedProgress = true;
      }
    }
    if (await guest.locator('#feedback[data-state=error]').count()) throw new Error('The workbench rejected the selected asset');
    const current = (await state()).plugin;
    return current && current.revision !== before && current;
  }, compress ? 'FFmpeg compression and background application' : 'confirmed background application', compress ? 660000 : 45000);
  assert.equal(await prompts(), count + 1, 'Every application must request fresh approval');
  assert.equal(active.kind, item.background === 'video' ? 'video' : 'image');
  if (active.kind === 'image') {
    const decoded = await main.evaluate(async revision => {
      const image = await window.desktop.pluginBackgroundImage(revision);
      return image.width > 0 && image.height > 0 && image.dataUrl.startsWith('data:image/png;base64,');
    }, active.revision);
    assert.ok(decoded, 'The host must decode the applied image');
    await checkReadingSurfaces(main, 'image-v1');
  }
  await guest.locator('#restore').waitFor();
  await guest.waitForFunction(() => !document.querySelector('#scan').disabled && document.querySelector('#progress').hidden);
  const status = await guest.evaluate(() => window.dfscFrontend.wallpaperPilot('status'));
  assert.equal(status.activeId, item.id, 'The active asset must match the selected catalog entry');
  report.assetChecks = (report.assetChecks ?? 0) + 1;
  if (compress) {
    const samples = await meter.evaluate(({ samples, observer }) => {
      observer.disconnect();
      return samples;
    });
    const result = status.compression;
    assert.ok(result && result.offerBytes > 0 && result.offerBytes <= 256 * 1024 * 1024);
    assert.ok(samples.includes(100), 'Missing completed progress');
    if (result.cached) report.cachedProgressSamples = samples.length;
    else {
      assert.ok(samples.some(value => value > 5 && value < 90), 'Missing real encoding progress');
      report.progressSamples = samples.filter(Boolean).length;
    }
    await meter.dispose();
    return result;
  }
  return active;
}

async function restore() {
  const count = await prompts();
  await guest.locator('#restore').click();
  await guest.locator('#restore').waitFor({ state: 'hidden' });
  await until(async () => !(await state()).plugin, 'previous background restored');
  assert.equal(await prompts(), count + 1, 'Restoring through the workbench also requests approval');
  assert.equal(await guest.evaluate(async () => (await window.dfscFrontend.wallpaperPilot('status')).activeId), null,
    'Restoring the prior background must clear the active asset');
  await personalUnchanged();
}

async function saveAppearance(patch) {
  const active = (await state()).plugin;
  assert.ok(active, 'Saving edits requires an active plugin background');
  await ipc('customBackgroundSave', { pluginRevision: active.revision, patch });
  await assertRecalled(patch);
}

async function assertRecalled(patch) {
  const { options } = (await state()).plugin;
  for (const [key, value] of Object.entries(patch)) assert.equal(options[key], value, `Setting not recalled: ${key}`);
  await personalUnchanged();
}

async function visible(page, value) {
  await page.evaluate(() => Object.defineProperty(document, 'hidden', { configurable: true, get: () => false }));
  await (await app.browserWindow(page)).evaluate((win, { visible }) =>
    win.webContents.send('runtime-event', { type: 'desktop_background_visibility', visible }), { visible: value });
}

const player = page => page.locator('[data-background-renderer="video-v1"] video');
async function checkReadingSurfaces(page, renderer) {
  await page.waitForFunction(value => document.documentElement.dataset.customBackgroundSurfaces === 'true'
    && document.documentElement.dataset.themeBackground === value, renderer);
  const owner = await app.browserWindow(page);
  // Exercise the transcript without sending a prompt or starting a model session.
  for (const [selector, messages] of [
    ['.new-session', []],
    ['.messages', [{ role: 'user', content: 'Background fixture', timestamp: Date.now() }]],
  ]) {
    await owner.evaluate((win, history) => win.webContents.send('runtime-event', { type: 'desktop_history', messages: history }), messages);
    const surface = page.locator(`#conversation-scroll ${selector}`);
    await surface.waitFor();
    assert.equal(await surface.evaluate(node => getComputedStyle(node).backgroundColor), 'rgba(0, 0, 0, 0)');
  }
  await owner.evaluate(win => win.webContents.send('runtime-event', { type: 'desktop_history', messages: [] }));
}

async function playback(page) {
  await visible(page, true);
  await checkReadingSurfaces(page, 'video-v1');
  await until(() => player(page).evaluate(video => video.readyState >= 2 && video.videoWidth > 0
    && video.currentTime > 0.15 && !video.paused).catch(() => false), 'decoded, advancing MP4');
  return player(page).evaluate(video => ({ width: video.videoWidth, height: video.videoHeight, duration: video.duration }));
}

async function stageRelease(directory, release) {
  await cp(release, join(directory, 'plugins', id), { recursive: true });
  await mkdir(join(directory, '.step-plugin'));
  await writeFile(join(directory, '.step-plugin', 'marketplace.json'), JSON.stringify({ name: marketName,
    plugins: [{ name: id, source: `./plugins/${id}`, description: manifest.description }] }));
}

async function prepareMarket() {
  await mkdir(workspace);
  await mkdir(join(profile, 'step-runtime', 'plugins'), { recursive: true });
  await writeFile(join(profile, 'step-runtime', 'plugins', '.stepcode-preinstalled'), '["steppage"]');
  await writeFile(join(profile, 'step-runtime', 'config.toml'),
    'defaultProvider = "fixture"\ndefaultModel = "fixture"\n[telemetry]\nenabled = false\n');
  await writeFile(join(profile, 'step-runtime', 'models.json'), JSON.stringify({ providers: { fixture: {
    api: 'openai-completions', baseUrl: `http://127.0.0.1:${provider.address().port}/v1`, apiKey: 'fixture-only',
    models: [{ id: 'fixture', name: 'Offline acceptance', contextWindow: 32768, maxTokens: 1024 }],
  } } }));
  await writeFile(join(profile, 'runtime-execution.json'), '{"mode":"resident"}\n');
  await writeFile(join(profile, 'preferences.json'), JSON.stringify({ theme: 'original-dark', language: 'en',
    workspace, workspaces: [workspace], autoCheckUpdates: false, autoGenerateSessionTitles: false,
    network: { mode: 'direct', proxyUrl: '' } }));
  // Use the host's legacy local-source fixture only for the upgrade baseline.
  // Fresh installs exercise the public marketplace-add path instead.
  await stageRelease(previous ? join(profile, 'step-runtime', 'marketplaces', marketName) : market, previous ?? source);
  await launch();

  const personalFile = join(profile, 'personal.png');
  const png = await app.evaluate(({ nativeImage }) => nativeImage.createFromBitmap(Buffer.alloc(32 * 32 * 4, 160),
    { width: 32, height: 32 }).toPNG().toString('base64'));
  await writeFile(personalFile, Buffer.from(png, 'base64'));
  await app.evaluate(({ BrowserWindow, dialog }, path) => {
    const win = BrowserWindow.getAllWindows().find(item => item.webContents.getURL().includes('/renderer/index.html'));
    const nativeVisible = win.isVisible.bind(win);
    if (nativeVisible() || win.isFocused()) throw new Error('The test must remain hidden');
    globalThis.pilotFixture = { win, nativeVisible, allow: false, prompts: 0, declined: 0 };
    win.isVisible = () => true;
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [path] });
    dialog.showMessageBox = async (_parent, options) => {
      const fixture = globalThis.pilotFixture;
      if (options.message?.endsWith(' · appearance.background.apply')) {
        if (fixture.allow) fixture.prompts++;
        else fixture.declined++;
        return { response: fixture.allow ? 1 : 0 };
      }
      throw new Error('Unexpected confirmation in the isolated profile');
    };
  }, personalFile);
  await ipc('customBackgroundImport');
  personal = await state();
  assert.ok(personal.image);
  original = await readFile(stateFile);
  if (!previous) {
    const added = await ipc('capabilityMutate', { action: 'marketplace-add', source: market });
    assert.deepEqual(added.warnings, []);
  }
  const catalog = await ipc('capabilityCatalog');
  assert.ok(catalog.marketplaces.some(item => item.name === marketName), 'Missing local marketplace source');
  const entry = catalog.available.find(item => item.name === id);
  assert.equal(entry.marketplace, marketName);
  assert.equal(entry.version, previous ? baseline.version : manifest.version);
  if (!previous) {
    assertPresentation(entry.package);
    assertIcon(entry.icon);
  }
  await main.getByRole('button', { name: 'Plugin marketplace', exact: true }).click();
  await main.getByRole('tab', { name: 'Discover', exact: true }).click();
  await main.getByRole('searchbox', { name: 'Search plugins', exact: true }).fill(id);
  const card = main.locator('.pc-plugin-row').filter({ hasText: manifest.name });
  if (!previous) await checkIconView(card, 'discover-icon');
  await card.getByRole('button', { name: 'Install', exact: true }).click();
  await main.getByRole('dialog', { name: `Install ${manifest.name}?`, exact: true })
    .getByRole('button', { name: 'Install plugin', exact: true }).click();
  const record = await until(async () => {
    const entry = await installed();
    return entry?.package && entry;
  }, 'recorded installation');
  await assertInstalledBytes(record, baseline ?? release);
  installationId = record.package.installationId;
  if (!previous) {
    assertPresentation(record.package);
    assertIcon(record.icon);
    await checkIconView(main.locator('.pc-plugin-header'), 'details-icon');
    report.checks.push('Packaged icon bytes and native decoding in Discover and plugin details');
  }
  assert.deepEqual(record.package.webui.host.permissions, webui.host.permissions);
  await personalUnchanged();
  report.checks.push('Native local market discovery, UI install, exact package fingerprint and permissions');
  return openWorkbench();
}

async function upgrade() {
  // Only the disposable source changes. The installed bytes must change via DFSC's updater.
  const next = join(scratch, 'next-market');
  await stageRelease(next, source);
  await app.evaluate(({ dialog }, path) => {
    dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [path] });
  }, next);
  const bound = await ipc('capabilityMutate', { action: 'marketplace-local', mode: 'bind', name: marketName });
  assert.deepEqual(bound.warnings, []);
  await ipc('capabilityMutate', { action: 'marketplace-update', name: marketName });
  const candidate = await until(async () => {
    const entry = await installed();
    report.updateStatus = entry?.update?.status;
    return entry?.update?.status === 'available' && entry;
  }, 'available update');
  assert.equal(candidate.update.version, manifest.version);
  const preview = await ipc('pluginUpdatePreflight', { id, ref: candidate.package.ref, candidate: candidate.update.ref });
  assert.ok(['ready', 'needs-release'].includes(preview.readiness), preview.readiness);
  const result = await ipc('pluginUpdateApply', { token: preview.token, release: preview.readiness === 'needs-release',
    ...(preview.frontendRunning && { closeFrontend: true }) });
  assert.equal(result.installation, 'committed');
  const record = await installed();
  await assertInstalledBytes(record, release);
  assert.equal(record.package.installationId, installationId, 'An in-place update must preserve the installation instance');
  assertPresentation(record.package);
  assertIcon(record.icon);
  const center = main.locator('.pc-center');
  if (!await center.isVisible()) await main.getByRole('button', { name: 'Plugin marketplace', exact: true }).click();
  if (await center.getAttribute('data-level') === 'detail')
    await center.getByRole('button', { name: 'All plugins', exact: true }).click();
  await main.getByRole('tab', { name: 'Installed', exact: true }).click();
  await main.getByRole('searchbox', { name: 'Search plugins', exact: true }).fill(id);
  const card = main.locator('.pc-plugin-row').filter({ hasText: manifest.name });
  await checkIconView(card, 'installed-icon');
  await card.getByRole('button', { name: `Read ${manifest.name} guide`, exact: true }).click();
  await checkIconView(main.locator('.pc-plugin-header'), 'upgraded-icon');
  report.upgradedFrom = baseline.version;
  report.checks.push('In-place upgrade through DFSC to the reviewed 0.3.7 package and icon');
}

async function exercise() {
  let items = await prepareMarket();
  const image = items.find(item => item.stellar && item.background && item.background !== 'video')
    ?? items.find(item => item.background === 'image' || item.background === 'cover');
  assert.ok(image, 'A still image or cover is required');
  await select(image);
  if (image.preview) await guest.locator('#image').waitFor();
  await allow(false);
  await guest.locator('#apply').click();
  await guest.waitForFunction(() => !document.querySelector('#scan').disabled);
  report.refusal = await app.evaluate(() => {
    const { declined, prompts } = globalThis.pilotFixture;
    return { declined, approved: prompts };
  });
  report.refusal.feedback = await guest.locator('#feedback').evaluate(node => node.dataset.state ?? null);
  report.refusal.background = (await state()).plugin?.kind ?? null;
  assert.equal(report.refusal.declined, 1, 'The host must request approval before the refusal');
  assert.equal(report.refusal.feedback, 'error', 'The gallery must report a refused application');
  assert.equal(report.refusal.background, null);
  assert.equal(await prompts(), 0);
  await personalUnchanged();
  const imageEdits = { brightness: 62, zoom: 113, positionX: 44 };
  await apply(image);
  await saveAppearance(imageEdits);
  await restore();
  await apply(image);
  await assertRecalled(imageEdits);
  await restore();
  report.checks.push('Real gallery scan, rejected approval, static application, edited settings and scoped restore');

  if (previous) {
    await upgrade();
    items = await openWorkbench();
    const sameImage = items.find(item => item.id === image.id);
    assert.ok(sameImage, 'The original asset must remain available after updating');
    await select(sameImage);
    await apply(sameImage);
    await assertRecalled(imageEdits);
    await restore();
    report.checks.push('Same-asset appearance edits survived the upgrade and fresh approval');
  }

  const video = items.find(item => item.background === 'video' && item.backgroundBytes > 0 && item.backgroundBytes <= 256 * 1024 * 1024);
  assert.ok(video, 'A directly playable MP4 is required');
  await select(video);
  await apply(video);
  await assertRecalled({ brightness: personal.options.brightness });
  report.video = await playback(main);
  assert.ok(report.video.duration <= 600);
  await ipc('miniChatOpen');
  mini = await until(async () => {
    for (const page of app.windows()) if (page !== main && page.url().endsWith('/renderer/index.html')
      && await page.evaluate(() => window.desktop?.surface === 'mini').catch(() => false)) return page;
  }, 'MiniChat');
  mini.on('pageerror', () => { pageErrors++; });
  const miniVideo = await playback(mini);
  assert.equal(miniVideo.width, report.video.width);
  await visible(mini, false);
  await until(() => player(mini).evaluate(video => video.paused), 'hidden MiniChat paused');
  await main.emulateMedia({ reducedMotion: 'reduce' });
  await player(main).waitFor({ state: 'detached' });
  await main.emulateMedia({ reducedMotion: 'no-preference' });
  await playback(main);
  await saveAppearance({ brightness: 68, zoom: 125 });
  await restore();
  await apply(video);
  await assertRecalled({ brightness: 68, zoom: 125 });
  report.checks.push('Main and MiniChat MP4 decode, transparent reading surfaces, pause, reduced motion and MP4 preference recall');

  if (args.includes('--compress')) {
    const oversized = items.find(item => item.background === 'video' && item.backgroundBytes > 256 * 1024 * 1024);
    assert.ok(oversized, 'A video over 256 MiB is required for --compress');
    await select(oversized);
    const first = await apply(oversized, true);
    assert.equal(first.cached, false);
    const dimensions = await playback(main);
    assert.ok(dimensions.duration <= 600);
    await saveAppearance({ brightness: 59 });
    await restore();
    const cached = await apply(oversized, true);
    assert.equal(cached.cached, true);
    assert.equal(cached.offerBytes, first.offerBytes);
    await assertRecalled({ brightness: 59 });
    report.compression = { originalBytes: first.originalBytes, offerBytes: first.offerBytes,
      width: dimensions.width, height: dimensions.height, cacheHit: true };
    report.checks.push('Installed FFmpeg progress, size limit, playback, cache hit and compressed-asset settings');
  }
  await restore();
  await personalUnchanged();
}

async function stopAndRemove() {
  const record = (await installed()).package;
  await ipc('pluginWebuiService', { ref: record.ref, action: 'stop' });
  const removal = await ipc('pluginRemovalPreflight', { id, ref: record.ref });
  assert.ok(['ready', 'needs-release'].includes(removal.readiness), removal.readiness);
  const result = await ipc('pluginRemovalApply', { token: removal.token, release: removal.readiness === 'needs-release',
    ...(removal.frontendRunning && { closeFrontend: true }) });
  assert.equal(result.installation, 'committed');
  assert.equal(await installed(), undefined);
  assert.equal(app.windows().some(page => page.url().startsWith(origin)), false);
  await ipc('capabilityMutate', { action: 'marketplace-remove', name: marketName });
  assert.equal((await ipc('capabilityCatalog')).available.some(item => item.name === id), false);
  await personalUnchanged();
  assert.equal((await readdir(join(profile, 'plugin-background-cache-v1')).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return [];
  })).length, 0);
  assert.ok(await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows().every(win => {
    const actual = win === globalThis.pilotFixture.win ? globalThis.pilotFixture.nativeVisible : win.isVisible.bind(win);
    return !win.isFocused() && !actual();
  })), 'Acceptance exposed a native window');
  report.checks.push('Workbench stop, uninstall, marketplace removal, snapshot cleanup and personal background preservation');
}

try {
  await exercise();
  await stopAndRemove();
  report.status = 'passed';
} catch (error) {
  report.failure = String(error.message).split('\n')[0].replace(/(?:#|&)dfsc-ticket=[^\s]+/gu, '[redacted]')
    .replace(/(?:gh[pousr]_|github_pat_)[a-zA-Z0-9_]+/gu, '[redacted]').slice(0, 400);
  report.failureAt = error.stack?.match(/verify-dfsc\.mjs:\d+:\d+/u)?.[0];
  process.exitCode = 1;
} finally {
  try {
    if (app) {
      try {
        await app.evaluate(({ BrowserWindow }) => {
          const fixture = globalThis.pilotFixture;
          if (fixture && !fixture.win.isDestroyed()) fixture.win.isVisible = fixture.nativeVisible;
          return BrowserWindow.getAllWindows().every(win => !win.isFocused());
        });
      } finally { await closeDesktopFixtureAndWait(app); }
    }
    safeToRemove = !launchAttempted || Boolean(app);
  } catch {
    report.status = 'failed';
    report.shutdown = 'Could not confirm host exit; isolated profile retained';
    process.exitCode = 1;
  }
  if (safeToRemove) {
    await removeTestProfile(scratch);
    report.profileRemoved = await lstat(scratch).then(() => false, error => {
      if (error.code !== 'ENOENT') throw error;
      return true;
    });
  } else {
    retainTestProfile(scratch);
    report.profileRemoved = false;
  }
  await new Promise(ready => provider.close(ready));
  report.modelRequests = modelRequests;
  report.pageErrors = pageErrors;
  if (pageErrors || modelRequests) { report.status = 'failed'; process.exitCode = 1; }
  await writeFile(join(output, 'results.json'), `${JSON.stringify(report, null, 2)}\n`, { flag: 'wx' });
  console.log(JSON.stringify({ ...report, evidence: output }, null, 2));
}
