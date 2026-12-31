import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { fork } from 'node:child_process';
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? 'playwright');
const repo = fileURLToPath(new URL('../', import.meta.url));
const root = process.env.WALLPAPER_PILOT_ROOT ?? join(repo, 'plugins', 'dfsc-wallpaper-pilot');
const entry = join(root, 'dist', 'wallpaper-webui.mjs');
await mkdir(join(repo, '.verify'), { recursive: true });
const output = await mkdtemp(join(repo, '.verify', 'ui-'));
const offers = join(output, 'ui-offers');
const screenshot = join(output, 'pilot-gallery.png');
const progressScreenshot = join(output, 'pilot-progress.png');
const narrowScreenshot = join(output, 'pilot-narrow.png');
const port = 47663;
const key = randomBytes(32).toString('base64url');
const instance = '22222222-2222-4222-8222-222222222222';
const origin = `http://127.0.0.1:${port}`;
const proof = (...fields) => createHmac('sha256', Buffer.from(key, 'base64url'))
  .update(JSON.stringify(fields)).digest('base64url');

await rm(offers, { recursive: true, force: true });
await mkdir(offers, { recursive: true });
const child = fork(entry, ['--dfsc-managed', '--port', String(port)], { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
let stderr = '';
child.stderr.on('data', chunk => { stderr += chunk; });
const ready = new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error(`Managed service did not start: ${stderr}`)), 10_000);
  child.once('message', message => {
    if (message?.type === 'dfsc-webui-ready') { clearTimeout(timer); resolve(); }
  });
  child.once('exit', code => { clearTimeout(timer); reject(new Error(`Managed service exited ${code}: ${stderr}`)); });
});
let browser;
try {
  child.send({ type: 'dfsc-webui-init', backgroundOffers: offers, key, instance });
  await ready;
  const nonce = randomBytes(32).toString('base64url');
  const at = Date.now();
  const issueResponse = await fetch(`${origin}/.well-known/dfsc-webui/issue`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nonce, at, proof: proof('local-ticket-v1', 'issue', instance, port, nonce, at) }),
  });
  assert.ok(issueResponse.ok, `Ticket issue returned ${issueResponse.status}`);
  const issued = await issueResponse.json();
  assert.match(issued.ticket, /^[\w-]{43}$/u);
  browser = await chromium.launch({ headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    globalThis.__pilotCalls = [];
    globalThis.dfscHost = {
      invoke: async (id, permission, input) => {
        globalThis.__pilotCalls.push({ permission, input });
        return { ok: true, value: input.operation === 'restore' ? { restored: true } : { revision: '33333333-3333-4333-8333-333333333333' } };
      },
    };
  });
  await page.goto(`${origin}/#dfsc-ticket=${issued.ticket}`);
  await page.waitForTimeout(1000);
  if (await page.locator('#scan').isDisabled()) {
    throw new Error(`Gallery bridge unavailable: ${await page.locator('#feedback').textContent()} | ${errors.join('; ')}`);
  }
  await page.getByRole('button', { name: /Scan library|扫描壁纸库/ }).click();
  await page.waitForFunction(() => document.querySelectorAll('#results .wallpaper').length > 0);
  const count = await page.locator('#results .wallpaper').count();
  assert.ok(count > 0);
  const catalog = await page.evaluate(() => window.dfscFrontend.wallpaperPilot('catalog'));
  assert.ok(catalog.items.every(item => item.background || item.stellar), 'UI catalog contains an inapplicable entry');
  const oversizedItem = catalog.items.find(item => item.background === 'video'
    && item.backgroundBytes > (item.backgroundLimit ?? 256 * 1024 * 1024));
  assert.ok(oversizedItem, 'No oversized MP4 fixture in the real library');
  await page.locator('#query').fill(oversizedItem.title);
  await page.locator('#results .wallpaper').first().click();
  const oversizedApply = page.locator('#apply');
  await oversizedApply.waitFor({ state: 'visible' });
  await page.waitForFunction(() => !document.querySelector('#scan').disabled);
  assert.ok(await oversizedApply.isEnabled(), 'Oversized MP4 must offer compression');
  assert.match(await oversizedApply.textContent(), /Apply MP4|应用 MP4/);
  assert.match(await page.locator('#selection-status').textContent(), /cached compressed copy|压缩缓存/);

  const jobId = '55555555-5555-4555-8555-555555555555';
  const steps = [
    { status: 'preparing', stage: 'starting', progress: 0 },
    { status: 'preparing', stage: 'probing', progress: 0.02 },
    { status: 'preparing', stage: 'encoding', progress: 0.55 },
    { status: 'preparing', stage: 'finalizing', progress: 0.99 },
    { status: 'ready', stage: 'done', progress: 1, offer: { operation: 'apply',
      offer: '66666666-6666-4666-8666-666666666666', format: 'mp4', title: 'Sigrika (compressed)',
      compressed: true, originalBytes: oversizedItem.backgroundBytes, offerBytes: 246814961 } },
  ];
  let jobPolls = 0;
  await page.route('**/api/offer', route => route.fulfill({ status: 202,
    contentType: 'application/json', body: JSON.stringify({ jobId }) }));
  await page.route(`**/api/job/${jobId}`, route => {
    const job = steps[Math.min(jobPolls++, steps.length - 1)];
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(job) });
  });
  await oversizedApply.click();
  await page.waitForFunction(() => document.querySelector('#progress-track')?.getAttribute('aria-valuenow') === '55');
  assert.ok(await page.locator('#progress').isVisible());
  assert.match(await page.locator('#progress-value').textContent(), /55%/);
  await page.evaluate(() => showProgress({ stage: 'encoding', progress: 0.08 }));
  const barVisibility = await page.locator('#progress-fill').evaluate(element => ({
    height: getComputedStyle(element.parentElement).height,
    minWidth: getComputedStyle(element).minWidth,
  }));
  assert.ok(parseFloat(barVisibility.height) >= 8);
  assert.ok(parseFloat(barVisibility.minWidth) >= 6);
  await page.evaluate(() => showProgress({ stage: 'encoding', progress: 0.55 }));
  await page.screenshot({ path: progressScreenshot, fullPage: true });
  await page.waitForFunction(() => globalThis.__pilotCalls.length === 1);
  await page.locator('#progress').waitFor({ state: 'hidden' });
  assert.match(await page.locator('#feedback').textContent(), /Compressed to|已压缩到/);
  await page.unroute('**/api/offer');
  await page.unroute(`**/api/job/${jobId}`);

  const errorJobId = '77777777-7777-4777-8777-777777777777';
  await page.route('**/api/offer', route => route.fulfill({ status: 202,
    contentType: 'application/json', body: JSON.stringify({ jobId: errorJobId }) }));
  await page.route(`**/api/job/${errorJobId}`, route => route.fulfill({ status: 200,
    contentType: 'application/json', body: JSON.stringify({ status: 'error', stage: 'failed',
      progress: 0.4, code: 'COMPRESSION_FAILED', error: 'Could not compress the MP4.' }) }));
  await oversizedApply.click();
  await page.waitForFunction(() => document.querySelector('#feedback').dataset.state === 'error');
  assert.match(await page.locator('#feedback').textContent(), /Could not compress/);
  await page.unroute('**/api/offer');
  await page.unroute(`**/api/job/${errorJobId}`);
  await page.evaluate(() => { globalThis.__pilotCalls = []; });

  const videoItem = catalog.items.find(item => item.background === 'video'
    && item.backgroundBytes <= (item.backgroundLimit ?? 256 * 1024 * 1024));
  assert.ok(videoItem, 'No applicable MP4 in the real library');
  await page.locator('#query').fill(videoItem.title);
  await page.locator('#results .wallpaper').first().click();
  const apply = page.locator('#apply');
  await apply.waitFor({ state: 'visible' });
  await page.waitForFunction(() => !document.querySelector('#apply').disabled);
  await apply.click();
  await page.waitForFunction(() => globalThis.__pilotCalls.length === 1);
  const call = await page.evaluate(() => globalThis.__pilotCalls[0]);
  assert.equal(call.permission, 'appearance.background.apply');
  assert.equal(call.input.operation, 'apply');
  assert.equal(call.input.format, 'mp4');
  assert.ok(call.input.offer);
  const restore = page.locator('#restore');
  await restore.waitFor({ state: 'visible' });
  await restore.click();
  await page.waitForFunction(() => globalThis.__pilotCalls.length === 2);
  const restored = await page.evaluate(() => globalThis.__pilotCalls[1]);
  assert.equal(restored.input.operation, 'restore');
  assert.equal(restored.input.revision, '33333333-3333-4333-8333-333333333333');

  const stellarItem = catalog.items.find(item => item.stellar);
  assert.ok(stellarItem, 'No Stellar gallery item');
  await page.locator('#query').fill(stellarItem.title);
  await page.locator('#results .wallpaper').first().click();
  const live = page.locator('#live');
  await live.waitFor({ state: 'visible' });
  await live.click();
  await page.waitForTimeout(1000);
  const frameInfo = await page.evaluate(() => ({
    url: location.href,
    frames: [...document.querySelectorAll('iframe')].map(frame => ({
      id: frame.id,
      src: frame.src,
      ready: frame.contentDocument?.readyState,
    })),
  }));
  assert.equal(frameInfo.frames.find(item => item.id === 'pilot-stellar-frame')?.ready, 'complete');
  const frame = page.frameLocator('#pilot-stellar-frame');
  await frame.locator('#scene-status').waitFor({ state: 'attached' });
  await frame.locator('canvas').waitFor({ state: 'attached' });
  await frame.locator('.back').click();
  await page.locator('#pilot-stellar-frame').waitFor({ state: 'detached' });

  await page.locator('#query').fill('');
  await page.locator('#results .wallpaper').first().click();
  await page.screenshot({ path: screenshot, fullPage: true });

  await page.setViewportSize({ width: 720, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const narrow = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
  assert.ok(narrow.scrollWidth <= narrow.width, `Narrow layout overflows: ${JSON.stringify(narrow)}`);
  await page.evaluate(() => showProgress({ stage: 'encoding', progress: 0.5 }));
  const transition = await page.locator('#progress-fill').evaluate(element => getComputedStyle(element).transitionDuration);
  assert.equal(transition, '0s');
  await page.evaluate(() => { hideProgress(); setFeedback('', ''); });
  await page.screenshot({ path: narrowScreenshot, fullPage: true });

  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ status: 'passed', visibleRows: count, screenshot, progressScreenshot,
    narrowScreenshot, narrow, reducedMotionTransition: transition, hostCalls: await page.evaluate(() => globalThis.__pilotCalls.length),
    stellarPreview: true }, null, 2));
} finally {
  await browser?.close();
  child.kill();
  if (child.exitCode === null) await new Promise(resolve => child.once('exit', resolve));
  await rm(offers, { recursive: true, force: true });
}
