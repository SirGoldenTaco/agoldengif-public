/*
 * aGoldenGIF: making GIFs. Used by desktop/gif-engine.js with the tools found on this computer:
 *   const gif = require("./gif-core")({ T, U, where, cookies, loginHelp, jsRuntime, unknown });
 *     T: { ffmpeg, ffprobe, gifski, ytdlp, magick }: functions giving each program's path (or "")
 *     U: { run, lastLines }
 *     where: the end of "<tool> isn't …" when a tool is missing
 *     jsRuntime: the JavaScript runtime yt-dlp may use; cookies / loginHelp / unknown: not used here
 *   gif.prepareJob(body, h)   h: { upload(id) -> {file, name, size}, job(id) -> a finished job }
 *   gif.runJob(job, api)      api: { dir, msg(text), pct(n), log(text), run(file, args, opts) }
 */
'use strict';
const fs = require('fs');
const path = require('path');
const WIN = process.platform === 'win32';

module.exports = function gifCore(env) {
const T = env.T, U = env.U;
const MAX_FRAMES = 2800;    // gifski is handed frame files on Windows' command line; this keeps it under the limit
const tail = (r) => U.lastLines((r && (r.err || r.out)) || '', 8);
function fail(msg, detail) { const e = new Error(msg); e.detail = detail; throw e; }
function need(name, what) { const p = T[name](); if (!p) fail(`${what || name} isn't ${env.where}.`); return p; }
const num = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : d; };
const even = (n) => Math.max(2, Math.floor(n / 2) * 2);

/* ------------------------------------------------------------------ probing */
async function probe(file) {
  const r = await U.run(need('ffprobe'), ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file], { timeout: 60000 });
  let j = {}; try { j = JSON.parse(r.out); } catch (e) {}
  const v = (j.streams || []).find((s) => s.codec_type === 'video' && !(s.disposition && s.disposition.attached_pic));
  if (!v) return null;
  const rate = (s) => { const [a, b] = String(s || '0/1').split('/').map(Number); return b ? a / b : 0; };
  let fps = rate(v.avg_frame_rate) || rate(v.r_frame_rate) || 25;
  if (fps > 240) fps = rate(v.r_frame_rate) || 30;
  let w = +v.width || 0, h = +v.height || 0;
  const rot = Math.abs(parseInt((v.tags && v.tags.rotate) || ((v.side_data_list || []).find((x) => x.rotation != null) || {}).rotation || 0, 10)) % 180;
  if (rot === 90) [w, h] = [h, w];
  const dur = parseFloat(v.duration) || parseFloat(j.format && j.format.duration) || (+v.nb_frames ? +v.nb_frames / fps : 0);
  return {
    width: w, height: h, fps: Math.round(fps * 1000) / 1000, duration: Math.round(dur * 1000) / 1000, codec: v.codec_name || '',
    pix: v.pix_fmt || '', alpha: /^(rgba|bgra|argb|abgr|yuva|gbrap|pal8|ya8|ya16)/.test(v.pix_fmt || ''),
    audio: (j.streams || []).some((s) => s.codec_type === 'audio'), frames: +v.nb_frames || Math.round(dur * fps), format: (j.format && j.format.format_name) || '',
  };
}
const PLAYABLE = ['h264', 'vp8', 'vp9', 'av1'];

/** Animated WebP: ffmpeg can't read the animation, so ImageMagick splits it into frames (keeping each frame's timing). */
async function webpToWork(api, src) {
  const magick = need('magick', 'ImageMagick (for animated WebP)');
  const fd = path.join(api.dir, 'wf'); fs.mkdirSync(fd, { recursive: true });
  api.msg('Reading the animated WebP…');
  const delays = await api.run(magick, ['identify', '-format', '%T\\n', src], { timeout: 120000 });
  let r = await api.run(magick, [src, '-coalesce', path.join(fd, 'f%05d.png')], { timeout: 10 * 60 * 1000 });
  const frames = fs.readdirSync(fd).filter((n) => n.endsWith('.png')).sort();
  if (!frames.length) fail("Couldn't read that WebP.", tail(r));
  const d = delays.out.split(/\s+/).filter(Boolean).map((x) => Math.max(2, +x || 10) / 100);
  const list = frames.map((f, i) => `file '${f}'\nduration ${d[i] || d[d.length - 1] || 0.1}`).join('\n') + `\nfile '${frames[frames.length - 1]}'\n`;
  fs.writeFileSync(path.join(fd, 'list.txt'), 'ffconcat version 1.0\n' + list);
  const out = path.join(api.dir, 'work.mkv');
  r = await api.run(need('ffmpeg'), ['-hide_banner', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(fd, 'list.txt'), '-fps_mode', 'vfr', '-c:v', 'ffv1', '-pix_fmt', 'bgra', out], { cwd: fd, timeout: 20 * 60 * 1000 });
  if (!r.ok) fail("Couldn't read that WebP.", tail(r));
  fs.rmSync(fd, { recursive: true, force: true });
  return out;
}

/** A small, easily seekable H.264 copy the app can play while you trim and crop. */
async function makePreview(api, src, info) {
  const out = path.join(api.dir, 'preview.mp4');
  api.msg('Getting the preview ready…');
  const scale = info.height > 720 || info.width > 1280 ? ["-vf", "scale='min(1280,iw)':'min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,format=yuv420p"] : ['-vf', 'pad=ceil(iw/2)*2:ceil(ih/2)*2,format=yuv420p'];
  const r = await api.run(need('ffmpeg'), ['-hide_banner', '-y', '-nostats', '-progress', 'pipe:1', '-i', src].concat(scale,
    ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22', '-g', String(Math.max(1, Math.round(info.fps / 2))), '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out]), {
    timeout: 3 * 3600 * 1000, onLine: (l, w) => { const m = w === 'out' && /^out_time_(?:us|ms)=(\d+)/.exec(l); if (m && info.duration) api.pct(50 + (+m[1] / 1e6 / info.duration) * 50); },
  });
  if (!r.ok) fail("Couldn't read that video.", tail(r));
  return out;
}

async function source(j, api) {
  const d = j.data;
  let src;
  if (d.url) {
    const y = need('ytdlp', 'yt-dlp');
    api.msg('Grabbing the video…');
    const a = ['--no-playlist', '--newline', '--no-mtime', '--encoding', 'utf-8', '--windows-filenames', '-P', api.dir, '-o', 'grab.%(ext)s',
      '--print', 'after_move:##F %(filepath)s', '--print', 'before_dl:##T %(title)s', '--no-simulate', '--max-filesize', '3G',
      '-f', 'bv*+ba/b', '-S', `res:${d.res},vcodec:h264,acodec:aac`, '--merge-output-format', 'mp4', '--remux-video', 'mp4'].concat(env.jsRuntime ? ['--js-runtimes', env.jsRuntime] : []);
    const ff = T.ffmpeg(); if (ff) a.push('--ffmpeg-location', path.dirname(ff));
    const ck = env.cookies ? env.cookies() : ''; if (ck) a.push('--cookies', ck);
    if (d.from != null || d.to != null) a.push('--download-sections', `*${d.from || 0}-${d.to != null ? d.to : 'inf'}`, '--force-keyframes-at-cuts');
    let title = '', file = '';
    const r = await api.run(y, a.concat([d.url]), {
      timeout: 2 * 3600 * 1000,
      onLine: (l) => {
        let m = /\[download\]\s+([\d.]+)%/.exec(l); if (m) api.pct(+m[1] * 0.9);
        m = /^##T (.*)$/.exec(l); if (m) title = m[1];
        m = /^##F (.*)$/.exec(l); if (m) file = m[1].trim();
      },
    });
    if (!file || !fs.existsSync(file)) {
      const all = fs.readdirSync(api.dir).filter((n) => /^grab\./.test(n) && !/\.part$/.test(n));
      if (all.length) file = path.join(api.dir, all[0]);
    }
    if (!file || !fs.existsSync(file)) {
      const why = tail(r);
      fail(/Unsupported URL/i.test(why) ? "That link isn't a video yt-dlp knows." : /private|login|sign in|cookies|authentication|nsfw|over 18|\bage\b/i.test(why) ? (env.loginHelp ? env.loginHelp() : 'That video needs a login on its site, so it can\'t be grabbed here.') : /larger than max-filesize/i.test(why) ? 'That video is too big (over 3 GB). Pick a part of it.' : "Couldn't grab that video.", why);
    }
    src = file;
    d.name = (title || 'clip').replace(/[\\/:*?"<>|]/g, '_').slice(0, 80);
  } else {
    src = path.join(api.dir, 'source' + path.extname(d.upload.name).toLowerCase());
    try { fs.linkSync(d.upload.file, src); } catch (e) { fs.copyFileSync(d.upload.file, src); }
    d.name = d.upload.name.replace(/\.[^.]+$/, '');
  }
  const ext = path.extname(src).toLowerCase().slice(1);
  let work = src;
  if (ext === 'webp') work = await webpToWork(api, src);
  let info = await probe(work);
  if (!info || !info.width) fail("That file has no video or animation in it.");
  if (info.duration <= 0) fail("Couldn't tell how long that video is.");
  const animated = ['gif', 'webp', 'apng', 'png'].includes(ext) || /gif|apng/.test(info.format);
  d.work = work; d.info = info; d.animated = animated;
  let file = work, preview = false;
  if (animated || !PLAYABLE.includes(info.codec) || !/mp4|mov|webm|matroska/.test(info.format)) { file = await makePreview(api, work, info); preview = true; }
  return { file, name: d.name + (preview ? '-preview.mp4' : path.extname(work)), mime: 'video/mp4',
    result: Object.assign({ name: d.name, animated, preview }, info) };
}

/* ------------------------------------------------------------------ finding a loop */
/** Small greyscale frames of part of a video, as one Uint8Array per frame. */
async function tinyFrames(api, src, start, len, fps, size, tag) {
  const out = path.join(api.dir, `tiny${tag}.raw`);
  const r = await api.run(need('ffmpeg'), ['-hide_banner', '-y', '-nostats', '-ss', String(Math.max(0, start)), '-t', String(len), '-i', src,
    '-vf', `fps=${fps},scale=${size}:${size}:flags=area,format=gray`, '-f', 'rawvideo', out], { timeout: 20 * 60 * 1000 });
  if (!fs.existsSync(out)) fail("Couldn't read that part of the video.", tail(r));
  const buf = fs.readFileSync(out); fs.unlinkSync(out);
  const n = Math.floor(buf.length / (size * size)), frames = [];
  for (let i = 0; i < n; i++) frames.push(buf.subarray(i * size * size, (i + 1) * size * size));
  return frames;
}
function diff(a, b) { let d = 0; for (let k = 0; k < a.length; k++) { const x = a[k] - b[k]; d += x < 0 ? -x : x; } return d / a.length; }

/**
 * Finds where the clip repeats: the pair of moments (start, end) whose pictures and motion match best, so cutting
 * there loops with no visible jump. Coarse search over the whole selection, then frame-exact around the best pair.
 */
async function findLoop(j, api) {
  const d = j.data, info = d.info;
  const a = d.start, L = d.end - d.start;
  const minLen = Math.max(0.4, Math.min(1.5, L * 0.12));
  api.msg('Looking for the loop…'); api.pct(5);
  const cf = Math.max(4, Math.min(30, info.fps || 30, Math.floor(1400 / L)));
  const F = await tinyFrames(api, d.src, a, L, cf, 24, 'c');
  const N = F.length;
  if (N < 6) fail('That part is too short to loop.');
  api.pct(35);
  const step = Math.max(1, Math.round(minLen * cf));
  // typical difference between unrelated moments, to turn the best match into a percentage
  let typ = 0, cnt = 0;
  for (let k = 0; k < 200; k++) { const i = Math.floor(Math.random() * N), jj = Math.floor(Math.random() * N); if (Math.abs(i - jj) >= step) { typ += diff(F[i], F[jj]); cnt++; } }
  typ = cnt ? typ / cnt : 30;
  const cand = [];
  for (let i = 1; i < N - step - 1; i++) {
    for (let k = i + step; k < N - 1; k++) {
      const s0 = diff(F[i], F[k]);
      if (s0 > typ * 0.6) continue;
      cand.push([s0 + 0.5 * (diff(F[i - 1], F[k - 1]) + diff(F[i + 1], F[k + 1])) / 2, i, k]);
    }
    if (i % 50 === 0) api.pct(35 + 40 * (i / N));
  }
  if (!cand.length) return done(null);
  cand.sort((x, y) => x[0] - y[0]);
  const best = cand[0][0];
  // among the near-best matches, the longest loop (so a video that repeats 3 times becomes the whole cycle, not a sliver)
  const pick = cand.filter((c) => c[0] <= best * 1.15 + 0.4).reduce((m, c) => (c[2] - c[1] > m[2] - m[1] ? c : m));
  let t0 = a + pick[1] / cf, t1 = a + pick[2] / cf;
  // frame-exact: compare the source's own frames around both ends
  api.msg('Lining up the frames…'); api.pct(80);
  const ff = Math.max(10, Math.min(60, Math.round(info.fps || 30))), w = 1.5 / cf;
  const A = await tinyFrames(api, d.src, t0 - w, 2 * w, ff, 32, 'a');
  const B = await tinyFrames(api, d.src, t1 - w, 2 * w, ff, 32, 'b');
  let fine = null;
  for (let i = 1; i < A.length - 1; i++) for (let k = 1; k < B.length - 1; k++) {
    const sc = diff(A[i], B[k]) + 0.5 * (diff(A[i - 1], B[k - 1]) + diff(A[i + 1], B[k + 1])) / 2;
    if (!fine || sc < fine[0]) fine = [sc, i, k];
  }
  if (fine) { t0 = Math.max(0, t0 - w) + fine[1] / ff; t1 = Math.max(0, t1 - w) + fine[2] / ff; }
  return done({ start: +t0.toFixed(3), end: +t1.toFixed(3), match: Math.max(0, Math.min(100, Math.round(100 * (1 - (fine ? fine[0] : best) / Math.max(1, typ))))) });

  function done(res) {
    const out = path.join(api.dir, 'loop.json');
    fs.writeFileSync(out, JSON.stringify(res || { none: true }));
    return { file: out, name: 'loop.json', mime: 'application/json', result: res || { none: true } };
  }
}

/* ------------------------------------------------------------------ encoding */
function fontFile() {
  const list = WIN ? ['C:\\Windows\\Fonts\\impact.ttf', 'C:\\Windows\\Fonts\\arialbd.ttf', 'C:\\Windows\\Fonts\\arial.ttf'] : ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'];
  return list.find((f) => fs.existsSync(f)) || '';
}
const ffPath = (p) => "'" + p.replace(/\\/g, '/').replace(/:/g, '\\:').replace(/'/g, "\\'") + "'";

// Colour looks (the page shows each one on the video with a CSS filter close to these)
const LOOKS = {
  bw: 'hue=s=0',
  sepia: 'colorchannelmixer=.393:.769:.189:0:.349:.686:.168:0:.272:.534:.131',
  warm: 'colorchannelmixer=rr=1.12:gg=1.02:bb=.84',      // the page's preview uses the same numbers (index.html lookShow)
  cool: 'colorchannelmixer=rr=.86:gg=1:bb=1.14',
  vivid: 'eq=saturation=1.45:contrast=1.08',
  faded: 'eq=contrast=.85:saturation=.72:brightness=.05',
};

function filters(s, info, width, fps, extra) {
  const f = [];
  // Smooth the seam: the clip's last moment fades into its first, so the loop has no visible jump.
  // The result is "seam" seconds shorter and ends exactly where it starts.
  let head = '';
  if (s.seam > 0 && s.mode === 'normal') {
    const c = Math.min(s.seam, (s.len - 0.1) / 2);
    if (c >= 0.04) {
      const sf = Math.max(fps, Math.min(60, info.fps || fps));
      head = `fps=${sf},split[sa][sb];[sa]trim=start=${c.toFixed(3)},setpts=PTS-STARTPTS[sm];[sb]trim=end=${c.toFixed(3)},setpts=PTS-STARTPTS[sh];` +
        `[sm][sh]xfade=transition=fade:duration=${c.toFixed(3)}:offset=${(s.len - 2 * c).toFixed(3)}`;
    }
  }
  if (s.crop) f.push(`crop=${s.crop.w}:${s.crop.h}:${s.crop.x}:${s.crop.y}`);
  if (s.speed !== 1) f.push(`setpts=PTS/${s.speed}`);
  f.push(`fps=${fps}`);
  const cw = s.crop ? s.crop.w : info.width;
  if (width && width < cw) f.push(`scale=${width}:-2:flags=lanczos`);
  if (s.flip) f.push('hflip');
  if (s.look && LOOKS[s.look]) f.push(LOOKS[s.look]);      // before the caption, so the caption stays white
  if (s.caption && s.captionFile) {
    const font = fontFile();
    if (font) {
      const cw0 = s.crop ? s.crop.w : info.width, ch0 = s.crop ? s.crop.h : info.height;
      const outH = width && width < cw0 ? (ch0 * width) / cw0 : ch0;
      const size = Math.max(10, Math.round(outH / ({ s: 12, m: 9, l: 6.5 }[s.captionSize] || 9)));
      const y = s.captionPos === 'top' ? 'h/22' : 'h-text_h-h/22';
      f.push(`drawtext=fontfile=${ffPath(font)}:textfile=${ffPath(s.captionFile)}:fontcolor=white:bordercolor=black:borderw=${Math.max(2, Math.round(size / 11))}:fontsize=${size}:x=(w-text_w)/2:y=${y}:line_spacing=4${s.captionTo > s.captionFrom ? `:enable='between(t,${s.captionFrom},${s.captionTo})'` : ''}`);      // shown only for part of the clip when asked
    }
  }
  let chain = (head ? head + ',' : '') + f.join(',');
  if (s.mode === 'reverse') chain += ',reverse';
  if (s.mode === 'boomerang') chain += ',split[a][b];[b]reverse,trim=start_frame=1[r];[a][r]concat=n=2:v=1:a=0';
  if (extra) chain += ',' + extra;
  return chain;
}

async function encodeOnce(api, s, info, width, quality, lossy, tag) {
  const ff = need('ffmpeg');
  const seek = ['-ss', String(s.start), '-t', String(s.len)];
  const outLen = (s.len / s.speed) * (s.mode === 'boomerang' ? 2 : 1);
  const progress = (base, span) => ({
    onLine: (l, w) => {
      if (w === 'err2') { const m = /(\d+)\s*\/\s*(\d+)/.exec(l); if (m && +m[2]) api.pct(base + span * (+m[1] / +m[2])); return; }
      const m = w === 'out' || w === 'err' ? /out_time_(?:us|ms)=(\d+)/.exec(l) : null; if (m) api.pct(base + span * Math.min(1, +m[1] / 1e6 / outLen));
    },
  });
  const out = path.join(api.dir, `out${tag}.${s.format === 'apng' ? 'png' : s.format}`);
  const nb = ['-hide_banner', '-y', '-nostats'];

  if (s.format === 'gif') {
    const gif = T.gifski();
    if (!gif) {
      // No gifski: ffmpeg's own palette GIF (good, not as good)
      const vf = filters(s, info, width, s.fps, `split[x][y];[x]palettegen=stats_mode=diff:max_colors=${quality >= 90 ? 256 : 192}[p];[y][p]paletteuse=dither=${quality >= 80 ? 'sierra2_4a' : 'bayer:bayer_scale=3'}:diff_mode=rectangle`);
      const r = await api.run(ff, nb.concat(['-progress', 'pipe:1'], seek, ['-i', s.src, '-filter_complex', vf, '-loop', s.loop ? '0' : '-1', out]), Object.assign({ timeout: 2 * 3600 * 1000 }, progress(0, 100)));
      if (!r.ok) fail("Couldn't make the GIF.", tail(r));
      return out;
    }
    const gargs = ['--fps', String(s.fps), '--quality', String(quality), '--repeat', s.loop ? '0' : '-1', '-o', out];
    if (lossy < 100) gargs.push('--lossy-quality', String(lossy), '--motion-quality', String(Math.max(1, Math.min(100, lossy + 10))));
    if (quality >= 100) gargs.push('--extra');
    if (!info.alpha && !s.pngFrames) {
      const vf = filters(s, info, width, s.fps);
      api.msg('Encoding the GIF…');
      const r = await api.run(ff, nb.concat(['-progress', 'pipe:2'], seek, ['-i', s.src, '-filter_complex', vf, '-f', 'yuv4mpegpipe', '-pix_fmt', 'yuv444p', '-strict', '-1', '-']), Object.assign({ timeout: 2 * 3600 * 1000, pipeTo: { file: gif, args: gargs.concat(['-']) } }, progress(0, 100)));
      if (r.ok && fs.existsSync(out) && fs.statSync(out).size > 0) return out;
      api.log('gifski pipe failed, using frame files: ' + tail(r));
      s.pngFrames = true;
    }
    // Frames as PNG files (keeps transparency)
    const fd = path.join(api.dir, 'frames' + tag); fs.rmSync(fd, { recursive: true, force: true }); fs.mkdirSync(fd, { recursive: true });
    api.msg('Cutting frames…');
    let r = await api.run(ff, nb.concat(['-progress', 'pipe:1'], seek, ['-i', s.src, '-filter_complex', filters(s, info, width, s.fps, 'format=rgba'), '-start_number', '0', path.join(fd, 'f%05d.png')]), Object.assign({ timeout: 2 * 3600 * 1000 }, progress(0, 30)));
    const frames = fs.readdirSync(fd).filter((n) => n.endsWith('.png')).sort();
    if (!frames.length) fail("Couldn't read frames from that video.", tail(r));
    if (frames.length > MAX_FRAMES) fail(`That's ${frames.length} frames; ${MAX_FRAMES} is the most. Make the clip shorter or lower the frame rate.`);
    api.msg('Encoding the GIF…');
    r = await api.run(gif, gargs.concat(frames), Object.assign({ cwd: fd, timeout: 2 * 3600 * 1000 }, progress(30, 70)));
    fs.rmSync(fd, { recursive: true, force: true });
    if (!r.ok || !fs.existsSync(out)) fail("gifski couldn't make the GIF.", tail(r));
    return out;
  }
  let enc;
  if (s.format === 'webp') {
    enc = ['-c:v', 'libwebp_anim', '-loop', s.loop ? '0' : '1', '-compression_level', '6', '-pix_fmt', info.alpha ? 'yuva420p' : 'yuv420p']
      .concat(quality >= 100 ? ['-lossless', '1', '-quality', '100'] : ['-quality', String(Math.round(quality * lossy / 100))]);
  } else if (s.format === 'apng') {
    enc = ['-plays', s.loop ? '0' : '1', '-f', 'apng', '-pred', 'mixed'];
  } else {
    enc = ['-c:v', 'libx264', '-crf', String(Math.round(14 + (100 - Math.min(quality, lossy)) * 0.18)), '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'];
  }
  const vf = filters(s, info, width, s.fps, s.format === 'mp4' ? 'pad=ceil(iw/2)*2:ceil(ih/2)*2' : '');
  let audio = ['-an'];
  let fc = vf;
  if (s.format === 'mp4' && s.sound && info.audio && s.mode === 'normal' && !(s.seam > 0)) {
    const at = []; let sp = s.speed; while (sp > 2) { at.push('atempo=2'); sp /= 2; } while (sp < 0.5) { at.push('atempo=0.5'); sp /= 0.5; } at.push('atempo=' + sp.toFixed(4));
    fc = `[0:v]${vf}[v];[0:a]${at.join(',')}[a]`;
    audio = ['-map', '[v]', '-map', '[a]', '-c:a', 'aac', '-b:a', '160k'];
  }
  api.msg('Encoding…');
  const r = await api.run(ff, nb.concat(['-progress', 'pipe:1'], seek, ['-i', s.src, '-filter_complex', fc], audio, enc, [out]), Object.assign({ timeout: 2 * 3600 * 1000 }, progress(0, 100)));
  if (!r.ok || !fs.existsSync(out)) fail("Couldn't encode that.", tail(r));
  return out;
}

async function encode(j, api) {
  const s = j.data, info = s.info;
  let width = s.width, quality = s.quality, lossy = s.lossy;
  let out = await encodeOnce(api, s, info, width, quality, lossy, '');
  // "Fit under N MB": lower the quality a little at a time, then the size
  if (s.maxBytes) {
    for (let tries = 1; fs.statSync(out).size > s.maxBytes && tries <= 7; tries++) {
      const ratio = s.maxBytes / fs.statSync(out).size;
      api.msg(`Too big (${(fs.statSync(out).size / 1048576).toFixed(1)} MB), shrinking (try ${tries})…`); api.pct(0);
      if (s.format !== 'apng' && lossy > 60 && ratio > 0.55) lossy = Math.max(55, lossy - 15);
      else { const cw = width || (s.crop ? s.crop.w : info.width); width = even(cw * Math.max(0.55, Math.min(0.9, Math.sqrt(ratio) * 0.97))); }
      if (s.format === 'mp4' || s.format === 'webp') quality = Math.max(40, quality - 5);
      try { fs.unlinkSync(out); } catch (e) {}
      out = await encodeOnce(api, s, info, width, quality, lossy, '');
    }
    if (fs.statSync(out).size > s.maxBytes) api.log(`could not get under ${(s.maxBytes / 1048576).toFixed(1)} MB; sending the smallest try`);
  }
  const ext = s.format === 'apng' ? 'png' : s.format;
  const size = fs.statSync(out).size;
  return { file: out, name: s.name + '.' + ext, mime: { gif: 'image/gif', webp: 'image/webp', mp4: 'video/mp4', apng: 'image/apng' }[s.format],
    result: { width: width || (s.crop ? s.crop.w : info.width), quality, lossy, size, fitted: !s.maxBytes || size <= s.maxBytes } };
}

/* ------------------------------------------------------------------ jobs */
async function prepareJob(b, h) {
  if (b.type === 'source') {
    if (b.url) {
      const url = String(b.url).trim();
      if (!/^https?:\/\/\S+$/i.test(url)) throw new Error("That doesn't look like a link.");
      const from = b.from === '' || b.from == null ? null : num(b.from, 0, 864000, 0);
      const to = b.to === '' || b.to == null ? null : num(b.to, 0, 864000, null);
      if (from != null && to != null && to <= from) throw new Error('The end of the part has to be after its start.');
      return { type: 'source', label: url, keep: true, data: { url, from, to, res: [480, 720, 1080, 1440, 2160].includes(+b.res) ? +b.res : 1080 } };
    }
    const u = h.upload(b.upload);
    if (!u) throw new Error('That upload is missing or unfinished. Pick the file again.');
    return { type: 'source', label: u.name, keep: true, data: { upload: u } };
  }
  if (b.type === 'loop') {
    const sj = h.job(b.source);
    if (!sj || sj.type !== 'source' || sj.status !== 'done') throw new Error('Load the video again first.');
    const info = sj.data.info;
    const start = num(b.start, 0, info.duration, 0);
    const end = Math.min(num(b.end, start + 0.5, info.duration + 0.05, info.duration), start + 120);   // up to 2 minutes looked at
    if (end - start < 0.8) throw new Error('Select at least a second of video to look for a loop in.');
    return { type: 'loop', label: 'find loop', data: { src: sj.data.work, info, start, end } };
  }
  if (b.type === 'encode') {
    const sj = h.job(b.source);
    if (!sj || sj.type !== 'source' || sj.status !== 'done') throw new Error('Load the video again first.');
    const info = sj.data.info;
    const start = num(b.start, 0, info.duration, 0);
    const end = num(b.end, start + 0.05, info.duration + 0.05, info.duration);
    const len = Math.max(0.05, end - start);
    const speed = num(b.speed, 0.1, 8, 1);
    const fps = num(b.fps, 1, 60, 25);
    const format = ['gif', 'webp', 'mp4', 'apng'].includes(b.format) ? b.format : 'gif';
    const mode = ['normal', 'reverse', 'boomerang'].includes(b.mode) ? b.mode : 'normal';
    let crop = null;
    if (b.crop && +b.crop.w > 0 && +b.crop.h > 0) {
      const x = Math.round(num(b.crop.x, 0, info.width - 2, 0)), y = Math.round(num(b.crop.y, 0, info.height - 2, 0));
      const w = even(num(b.crop.w, 2, info.width - x, info.width)), hh = even(num(b.crop.h, 2, info.height - y, info.height));
      if (w < info.width || hh < info.height) crop = { x, y, w, h: hh };
    }
    const frames = Math.ceil((len / speed) * fps * (mode === 'boomerang' ? 2 : 1));
    if (format === 'gif' && frames > MAX_FRAMES) throw new Error(`That would be ${frames} frames; ${MAX_FRAMES} is the most for a GIF. Make it shorter or lower the frame rate.`);
    const cw = crop ? crop.w : info.width;
    const width = b.width ? even(num(b.width, 16, Math.max(16, cw), cw)) : 0;
    const caption = String(b.caption || '').trim().slice(0, 200);
    const data = {
      src: sj.data.work, info, name: String(b.name || sj.data.name || 'clip').replace(/[\\/:*?"<>|]/g, '_').slice(0, 80) || 'clip',
      start, len, speed, fps, format, mode, crop, seam: mode === 'normal' ? num(b.seam, 0, 3, 0) : 0, width: width && width < cw ? width : 0, loop: b.loop === true, flip: !!b.flip, look: LOOKS[b.look] ? b.look : '', sound: !!b.sound,
      quality: Math.round(num(b.quality, 1, 100, 90)), lossy: Math.round(num(b.lossy, 1, 100, 100)),
      maxBytes: b.maxMB ? Math.round(num(b.maxMB, 0.2, 2000, 0) * 1048576) : 0,
      caption, captionFrom: num(b.captionFrom, 0, 3600, 0), captionTo: num(b.captionTo, 0, 3600, 0), captionPos: b.captionPos === 'top' ? 'top' : 'bottom', captionSize: ['s', 'm', 'l'].includes(b.captionSize) ? b.captionSize : 'm',
    };
    return { type: 'encode', label: `${data.name} → ${format} ${fps} fps`, data };
  }
  throw new Error(env.unknown || "That request isn't known.");
}

async function runJob(j, api) {
  if (j.type === 'source') return source(j, api);
  if (j.type === 'loop') return findLoop(j, api);
  if (j.data.caption) { j.data.captionFile = path.join(api.dir, 'caption.txt'); fs.writeFileSync(j.data.captionFile, j.data.caption); }
  return encode(j, api);
}

return { prepareJob, runJob, probe, MAX_FRAMES };
};
