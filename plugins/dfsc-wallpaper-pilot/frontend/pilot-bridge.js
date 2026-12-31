(() => {
  if (window.parent !== window && window.parent.dfscFrontend?.wallpaperPilot) {
    window.dfscFrontend = { wallpaperPilot: (...args) => window.parent.dfscFrontend.wallpaperPilot(...args) };
    return;
  }
  const permission = 'appearance.background.apply';
  const language = navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
  let session;
  let activeId = sessionStorage.getItem('wallpaper-active-id');
  let revision = sessionStorage.getItem('wallpaper-revision');
  let lastCompression = null;
  let activeJobId = null;

  const status = () => ({ activeId: revision ? activeId : null, videoFailed: false, compatible: true, language,
    ...(lastCompression ? { compression: lastCompression } : {}) });
  const call = async (path, method = 'GET', body) => {
    const response = await fetch(path, { method,
      headers: { ...(session ? { 'x-wallpaper-session': session } : {}),
        ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { body: JSON.stringify(body) } : {}) });
    if (!response.ok) {
      const value = await response.json().catch(() => ({}));
      const error = new Error(value.error || 'Request failed');
      if (value.code) error.code = value.code;
      throw error;
    }
    return response;
  };
  let readyError;
  const ready = (async () => {
    const ticket = new URLSearchParams(location.hash.slice(1)).get('dfsc-ticket');
    history.replaceState(null, '', location.pathname + location.search);
    if (!ticket || !globalThis.dfscHost) throw new Error('Open the gallery from DFSC.');
    ({ session } = await (await call('/api/session', 'POST', { ticket })).json());
  })().catch(error => { readyError = error; });
  const clear = () => {
    activeId = null;
    revision = null;
    lastCompression = null;
    sessionStorage.removeItem('wallpaper-active-id');
    sessionStorage.removeItem('wallpaper-revision');
  };
  async function requestOffer(id, onProgress) {
    const response = await call('/api/offer', 'POST', { id });
    if (response.status !== 202) return response.json();
    const { jobId } = await response.json();
    activeJobId = jobId;
    let settled = false;
    try {
      while (true) {
        const job = await (await call(`/api/job/${jobId}`)).json();
        onProgress?.({ status: job.status, stage: job.stage, progress: job.progress });
        if (job.status === 'ready') {
          settled = true;
          return job.offer;
        }
        if (job.status === 'error') {
          settled = true;
          const error = new Error(job.error || 'Compression failed');
          error.code = job.code;
          throw error;
        }
        await new Promise(resolve => setTimeout(resolve, 400));
      }
    } finally {
      if (activeJobId === jobId) activeJobId = null;
      if (!settled) void fetch(`/api/job/${jobId}`, { method: 'DELETE',
        headers: { 'x-wallpaper-session': session ?? '' }, keepalive: true }).catch(() => {});
    }
  }
  async function applyBackground(id, onProgress) {
    const offered = await requestOffer(id, onProgress);
    const input = { operation: offered.operation, offer: offered.offer, format: offered.format, title: offered.title };
    try {
      const result = await globalThis.dfscHost.invoke(crypto.randomUUID(), permission, input);
      if (!result.ok) {
        if (result.error === 'STALE_CONTEXT') clear();
        throw new Error(result.error);
      }
      revision = result.value.revision;
      activeId = revision ? id : null;
      lastCompression = offered.compressed ? { originalBytes: offered.originalBytes, offerBytes: offered.offerBytes,
        cached: offered.cached === true } : null;
      if (revision) {
        sessionStorage.setItem('wallpaper-revision', revision);
        sessionStorage.setItem('wallpaper-active-id', id);
      } else clear();
      return status();
    } finally {
      if (input.offer) await call(`/api/offer/${input.offer}`, 'DELETE').catch(() => {});
    }
  }
  async function restoreBackground() {
    if (!revision) return status();
    const result = await globalThis.dfscHost.invoke(crypto.randomUUID(), permission, { operation: 'restore', revision });
    if (!result.ok) {
      if (result.error === 'STALE_CONTEXT') clear();
      throw new Error(result.error);
    }
    clear();
    return status();
  }
  async function preview(id) {
    const response = await call(`/api/preview/${id}`);
    const blob = await response.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    return { dataUrl };
  }

  window.dfscFrontend = { wallpaperPilot: async (action, input, onProgress) => {
    if (action === 'status') return status();
    await ready;
    if (readyError) throw readyError;
    if (action === 'cached') {
      const response = await call('/api/cached');
      return response.status === 204 ? null : response.json();
    }
    if (action === 'catalog') return (await call('/api/catalog')).json();
    if (action === 'preview') return preview(input);
    if (action === 'apply') return applyBackground(input, onProgress);
    if (action === 'restore') return restoreBackground();
    if (action === 'stellar-schema')
      return (await call(`/api/stellar-schema?id=${encodeURIComponent(input.id)}&lang=${language}`)).json();
    if (action === 'stellar-patch') return (await call('/api/stellar-patch', 'POST', input)).json();
    throw new Error('Unavailable action');
  } };

  addEventListener('pagehide', () => {
    const jobId = activeJobId;
    if (!jobId) return;
    activeJobId = null;
    void fetch(`/api/job/${jobId}`, { method: 'DELETE',
      headers: { 'x-wallpaper-session': session ?? '' }, keepalive: true }).catch(() => {});
  });

  const setupLivePreview = () => {
    const live = document.getElementById('live');
    if (!live) return;
    live.addEventListener('click', event => {
      event.preventDefault();
      let frame = document.getElementById('pilot-stellar-frame');
      if (!frame) {
        frame = document.createElement('iframe');
        frame.id = 'pilot-stellar-frame';
        frame.title = 'Stellar Cruise live preview';
        document.body.append(frame);
        frame.addEventListener('load', () => {
          const back = frame.contentDocument?.querySelector('.back');
          if (back) back.addEventListener('click', loadEvent => { loadEvent.preventDefault(); frame.remove(); });
        });
      }
      frame.src = live.href;
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupLivePreview, { once: true });
  else setupLivePreview();
})();
