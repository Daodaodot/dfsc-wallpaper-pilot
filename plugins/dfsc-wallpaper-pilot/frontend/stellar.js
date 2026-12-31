const id = new URLSearchParams(location.search).get('id');
const bridge = window.dfscFrontend?.wallpaperPilot;
const host = window.wallpaperPropertyListener;
const status = document.querySelector('#scene-status');
const fields = document.querySelector('#properties');
const back = document.querySelector('.back');
let language = 'en', changes = {}, running = false, configured = false;
const t = (en, zh) => language === 'zh' ? zh : en;
if (/^[a-f0-9]{64}$/.test(id ?? '')) back.href = `index.html?selected=${id}`;

async function send() {
  if (running) return;
  running = true;
  try {
    while (Object.keys(changes).length) {
      const next = changes; changes = {};
      host.applyUserProperties(await bridge('stellar-patch', { id, changes: next }));
    }
  } catch {
    changes = {};
    fields.disabled = true;
    status.hidden = false;
    status.textContent = t('Preview settings unavailable', '\u9884\u89c8\u8bbe\u7f6e\u4e0d\u53ef\u7528');
    configured = false;
  } finally { running = false; }
}

function state() {
  if (!configured) return;
  const scene = window.StellarWallpaper.state();
  fields.disabled = !scene.ready;
  fields.hidden = !scene.ready;
  status.hidden = scene.ready;
  status.textContent = scene.failed
    ? t('Live graphics unavailable', '\u52a8\u6001\u753b\u9762\u4e0d\u53ef\u7528')
    : t('Loading Stellar Cruise\u2026', '\u6b63\u5728\u52a0\u8f7d\u661f\u8fb0\u5de1\u822a\u2026');
}

async function start() {
  try {
    const schema = await bridge('stellar-schema', { id });
    language = schema.language;
    document.documentElement.lang = language;
    document.querySelector('.controls').setAttribute('aria-label', t('Live preview', '\u52a8\u6001\u9884\u89c8'));
    back.querySelector('span').textContent = t('Wallpaper library', '\u58c1\u7eb8\u5e93');
    const defaults = {};
    for (const field of schema.fields) {
      const label = document.createElement('label'), name = document.createElement('span');
      const input = document.createElement('input'), display = document.createElement('output');
      name.textContent = field.id === 'speed' ? t('Flow speed', field.label) : t('Show title', field.label);
      input.id = field.id;
      input.setAttribute('aria-label', name.textContent);
      label.append(name);
      if (field.type === 'slider') {
        input.type = 'range';
        input.min = field.min; input.max = field.max; input.step = field.step; input.value = field.defaultValue;
        display.value = input.value;
        display.htmlFor = field.id;
        label.append(display);
      } else {
        input.type = 'checkbox';
        input.checked = field.defaultValue;
      }
      input.addEventListener('input', () => {
        changes[field.id] = input.type === 'range' ? Number(input.value) : input.checked;
        display.value = input.value;
        void send();
      });
      label.append(input);
      fields.append(label);
      defaults[field.id] = field.defaultValue;
    }
    host.applyUserProperties(await bridge('stellar-patch', { id, changes: defaults }));
    configured = true;
    new MutationObserver(state).observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-ready', 'data-fallback'],
    });
    state();
  } catch {
    host?.setPaused(true);
    status.textContent = t('Stellar Cruise preview unavailable', '\u661f\u8fb0\u5de1\u822a\u9884\u89c8\u4e0d\u53ef\u7528');
  }
}
void start();
