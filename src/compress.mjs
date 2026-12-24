import { execFile, spawn } from 'node:child_process';
import { stat, unlink } from 'node:fs/promises';
import { delimiter, dirname, join } from 'node:path';
import { promisify } from 'node:util';
import { cacheKey, copyCachedFile, readCache, storeCache } from './cache.mjs';

const exec = promisify(execFile);
const windows = process.platform === 'win32';
const maxOutputBytes = 256 * 1024 * 1024;

export class CompressionError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

async function registryPath(key, signal) {
  if (!windows) return '';
  const reg = join(process.env.SystemRoot ?? 'C:\\Windows', 'System32', 'reg.exe');
  try {
    const { stdout } = await exec(reg, ['query', key, '/v', 'Path'], {
      timeout: 5000, windowsHide: true, maxBuffer: 65536, signal,
    });
    const line = stdout.split(/\r?\n/u).find(value => /\sPath\s+REG_(?:EXPAND_)?SZ\s+/iu.test(value));
    return line?.replace(/^.*?\sPath\s+REG_(?:EXPAND_)?SZ\s+/iu, '').trim() ?? '';
  } catch (error) {
    if (signal?.aborted) throw error;
    return '';
  }
}

function expandPath(value) {
  const systemRoot = process.env.SystemRoot ?? process.env.WinDir ?? 'C:\\Windows';
  return value.replace(/%([^%]+)%/gu, (_match, name) => {
    if (/^systemroot$/iu.test(name) || /^windir$/iu.test(name)) return systemRoot;
    if (/^programfiles\(x86\)$/iu.test(name)) return join(systemRoot, '..', 'Program Files (x86)');
    if (/^programfiles$/iu.test(name)) return join(systemRoot, '..', 'Program Files');
    return `%${name}%`;
  });
}

async function commandDirectories(signal) {
  const values = [process.env.PATH ?? '', await registryPath('HKCU\\Environment', signal),
    await registryPath('HKLM\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\Environment', signal)];
  const directories = [];
  const seen = new Set();
  for (const value of values) for (const part of expandPath(value).split(delimiter)) {
    const directory = part.trim().replace(/^"|"$/gu, '');
    if (!directory) continue;
    const key = windows ? directory.toLowerCase() : directory;
    if (seen.has(key)) continue;
    seen.add(key);
    directories.push(directory);
  }
  return directories;
}

async function resolveCommand(name, signal) {
  const executable = windows ? `${name}.exe` : name;
  try {
    const { stdout } = await exec(windows ? 'where.exe' : 'which', [name], {
      timeout: 5000, windowsHide: true, maxBuffer: 16384, signal,
    });
    const path = stdout.split(/\r?\n/u).find(line => line.trim());
    if (path) return path.trim();
  } catch (error) {
    if (signal?.aborted) throw error;
  }
  for (const directory of await commandDirectories(signal)) {
    const candidate = join(directory, executable);
    try { if ((await stat(candidate)).isFile()) return candidate; } catch { /* Try the next PATH entry. */ }
  }
  throw new CompressionError('FFMPEG_NOT_FOUND', `${name} was not found. Install FFmpeg and add its bin folder to PATH.`);
}

async function isFile(path) {
  try { return (await stat(path)).isFile(); } catch { return false; }
}

export async function findFfmpeg(signal) {
  const ffmpeg = await resolveCommand('ffmpeg', signal);
  const sibling = join(dirname(ffmpeg), windows ? 'ffprobe.exe' : 'ffprobe');
  const ffprobe = await isFile(sibling) ? sibling : await resolveCommand('ffprobe', signal);
  return { ffmpeg, ffprobe };
}

async function probe(ffprobe, input, signal) {
  const { stdout } = await exec(ffprobe, ['-v', 'error', '-show_entries',
    'format=duration:stream=codec_type,bit_rate', '-of', 'json', input], {
    timeout: 15_000, windowsHide: true, maxBuffer: 1024 * 1024, signal,
  });
  const value = JSON.parse(stdout);
  const duration = Number(value.format?.duration);
  const audio = Number(value.streams?.find(stream => stream.codec_type === 'audio')?.bit_rate ?? 0);
  if (!Number.isFinite(duration) || duration <= 0 || duration > 600)
    throw new CompressionError('INVALID_VIDEO', 'The MP4 duration is invalid or exceeds 10 minutes.');
  return { duration, audioBitRate: Number.isFinite(audio) ? audio : 0 };
}

function encode(ffmpeg, input, output, videoMaxRate, signal, onProgress, duration, range) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ['-nostdin', '-hide_banner', '-loglevel', 'error', '-y', '-i', input,
      '-map', '0:v:0', '-map', '0:a:0?', '-c:v', 'libx264', '-preset', 'medium', '-crf', '22',
      '-maxrate', String(videoMaxRate), '-bufsize', String(videoMaxRate * 2), '-pix_fmt', 'yuv420p',
      '-threads', '16', '-c:a', 'copy', '-progress', 'pipe:1', '-nostats', '-movflags', '+faststart', output], {
      windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'],
    });
    let stderr = '', buffer = '', last = 0;
    const abort = () => child.kill('SIGTERM');
    if (signal?.aborted) abort();
    else signal?.addEventListener('abort', abort, { once: true });
    child.stdout.on('data', chunk => {
      buffer += chunk.toString('utf8');
      const lines = buffer.split(/\r?\n/u);
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        const index = line.indexOf('=');
        if (index < 0 || line.slice(0, index) !== 'out_time_us') continue;
        const out = Number(line.slice(index + 1));
        if (!Number.isFinite(out) || out <= 0) continue;
        const now = Date.now();
        if (now - last < 200) continue;
        last = now;
        const ratio = Math.min(1, Math.max(0, out / 1_000_000 / duration));
        onProgress?.({ stage: 'encoding', progress: range[0] + ratio * (range[1] - range[0]) });
      }
    });
    child.stderr.on('data', chunk => {
      if (stderr.length < 65536) stderr += chunk.toString('utf8');
    });
    child.once('error', error => reject(new CompressionError('COMPRESSION_FAILED', error.message)));
    child.once('close', code => {
      signal?.removeEventListener('abort', abort);
      if (code === 0) return resolve();
      if (signal?.aborted) return reject(new CompressionError('CANCELLED', 'Background preparation was cancelled.'));
      reject(new CompressionError('COMPRESSION_FAILED', stderr.trim() || 'FFmpeg could not compress the MP4.'));
    });
  });
}

export async function compressMp4({ input, output, cacheDir, signal, onProgress } = {}) {
  onProgress?.({ stage: 'starting', progress: 0 });
  const source = await stat(input);
  const key = cacheKey(input, source);
  const cached = await readCache(cacheDir, key);
  if (cached) {
    try {
      const bytes = await copyCachedFile(cached, output);
      onProgress?.({ stage: 'cached', progress: 1 });
      return { bytes, cached: true, cacheKey: key };
    } catch {
      await unlink(cached.path).catch(() => {});
    }
  }
  const { ffmpeg, ffprobe } = await findFfmpeg(signal);
  onProgress?.({ stage: 'probing', progress: 0.02 });
  const { duration, audioBitRate } = await probe(ffprobe, input, signal);
  const totalBitRate = Math.floor(maxOutputBytes * 8 * 0.94 / duration);
  let videoMaxRate = Math.max(500_000, Math.min(24_000_000, totalBitRate - audioBitRate - 512_000));
  onProgress?.({ stage: 'encoding', progress: 0.05 });
  await encode(ffmpeg, input, output, videoMaxRate, signal, onProgress, duration, [0.05, 0.9]);
  let bytes = (await stat(output)).size;
  if (bytes > maxOutputBytes) {
    if (videoMaxRate <= 500_000)
      throw new CompressionError('OUTPUT_TOO_LARGE', 'The compressed MP4 still exceeds the 256 MiB host limit.');
    videoMaxRate = Math.max(500_000, Math.floor(videoMaxRate * 0.85));
    onProgress?.({ stage: 'encoding', progress: 0.9 });
    await encode(ffmpeg, input, output, videoMaxRate, signal, onProgress, duration, [0.9, 0.98]);
    bytes = (await stat(output)).size;
  }
  if (bytes > maxOutputBytes)
    throw new CompressionError('OUTPUT_TOO_LARGE', 'The compressed MP4 still exceeds the 256 MiB host limit.');
  onProgress?.({ stage: 'finalizing', progress: 0.99 });
  if (cacheDir) await storeCache(cacheDir, key, output).catch(() => {});
  return { bytes, duration, audioBitRate, videoMaxRate, cached: false, cacheKey: key };
}
