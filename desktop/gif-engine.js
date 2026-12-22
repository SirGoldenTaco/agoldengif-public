/* aGoldenGIF: GIFs made here, with the free tools found on this computer (the work itself:
 * gif-core.js). Nothing is uploaded anywhere.
 *   ffmpeg + ffprobe (needed), gifski (the best GIFs; without it ffmpeg makes them), yt-dlp (only for "Make GIFs from
 *   links"), ImageMagick (only to open animated WebP files).
 *   Settings → Tools shows which are found and offers "Get it": only when pressed, after saying what is downloaded from
 *   where and how big it is, the official file is downloaded from the project's own GitHub releases (into
 *   Downloads/<the app's name> tools), checked against the SHA-256 GitHub gives for it, then unpacked or copied into the
 *   shared aGolden tools folder (ImageMagick: its own installer opens). Nothing is installed in the system.
 * The page reaches it through web/local.js: jobs (source, loop, encode), each with its progress and its file. */
"use strict";
const { app, ipcMain, shell, protocol } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFile } = require("child_process");
/* Unpacks a downloaded archive. Windows' own tar is called by its full path: a different tar.exe earlier on the PATH
   (Git and other tools install one) can't read .zip files. If that fails and it is a .zip, Windows PowerShell's
   Expand-Archive is tried. A failure says what each one answered and where the downloaded file is kept, so it can be
   unpacked by hand and picked with Choose a file. */
function agUnpack(file, dest) {
  const W = process.platform === "win32", sys = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32");
  const run = (cmd, args, env) => new Promise((res) => { try { execFile(cmd, args, { windowsHide: true, timeout: 600000, env: Object.assign({}, process.env, env || {}) }, (err, so, se) => res(err ? String(String(se || "").trim().split(/\r?\n/).filter(Boolean).pop() || (err.code === "ENOENT" ? "not found on this PC" : err.code || err.message) || "failed").slice(0, 220) : "")); } catch (e) { res(String(e.message || e).slice(0, 220)); } });
  return (async () => {
    const why = [], t = await run(W ? path.join(sys, "tar.exe") : "tar", ["-xf", file, "-C", dest]);
    if (!t) return;
    why.push("tar: " + t);
    if (W && /\.zip$/i.test(file)) {
      try { fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true }); } catch {}
      const p = await run(path.join(sys, "WindowsPowerShell", "v1.0", "powershell.exe"), ["-NoProfile", "-NonInteractive", "-Command", "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:AG_UNPACK_FILE -DestinationPath $env:AG_UNPACK_DEST -Force"], { AG_UNPACK_FILE: file, AG_UNPACK_DEST: dest });
      if (!p) return;
      why.push("PowerShell: " + p);
    }
    // in the language the app is set to (lang/<code>.json; i18n-main.js), queue Q058
    let msg = "Couldn't unpack it. {1}. The downloaded file is kept here: {2} (unpack it yourself, then use Choose a file…).";
    try { msg = require("./i18n-main").t(msg, why.join(" · "), file); } catch { msg = msg.replace("{1}", why.join(" · ")).replace("{2}", file); }
    throw new Error(msg);
  })();
}
const U = require("./run-util");

const WIN = process.platform === "win32", X = WIN ? ".exe" : "";
const PF = process.env.ProgramFiles || "C:\\Program Files", PF86 = process.env["ProgramFiles(x86)"] || "C:\\Program Files (x86)";
const toolsDir = () => tf.dir();        // the tools folder every aGolden app shares (toolfind.js)
const E = (k) => process.env[k] || "";
const tf = require("./toolfind")(app);        // where each tool is: the shared aGolden tools folder, your choice, the usual places, PATH
const FF = WIN ? ["C:\\ffmpeg\\bin", PF + "\\ffmpeg\\bin", PF + "\\ffmpeg*\\bin", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*FFmpeg*\\*\\bin"] : [];
const SPECS = {
  ffmpeg: { name: "ffmpeg", exe: ["ffmpeg"], own: "ffmpeg", places: FF },
  ffprobe: { name: "ffprobe", exe: ["ffprobe"], own: "ffmpeg", places: FF },
  gifski: { name: "gifski", exe: ["gifski"], own: "gifski", places: WIN ? [PF + "\\gifski", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*gifski*"] : [] },
  ytdlp: { name: "yt-dlp", exe: ["yt-dlp"], own: "yt-dlp", places: WIN ? [E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*yt-dlp*"] : [] },
  magick: { name: "ImageMagick", exe: WIN ? ["magick"] : ["magick"], places: WIN ? [PF + "\\ImageMagick*", PF86 + "\\ImageMagick*"] : [] },
};
tf.setup(SPECS);
const T = {
  ffmpeg: () => tf.find("ffmpeg", SPECS.ffmpeg),
  ffprobe: () => { const c = tf.chosen("ffmpeg"), sib = c && path.join(path.dirname(c), path.basename(c).replace(/ffmpeg/i, "ffprobe")); return (sib && fs.existsSync(sib) ? sib : "") || tf.find("ffprobe", SPECS.ffprobe); },      // next to the ffmpeg you chose
  gifski: () => tf.find("gifski", SPECS.gifski),
  ytdlp: () => tf.find("ytdlp", SPECS.ytdlp),
  magick: () => tf.find("magick", SPECS.magick),
};
// yt-dlp needs a JavaScript runtime for some sites: this app's own one, started as plain Node (no window)
const YT_ENV = { ELECTRON_RUN_AS_NODE: "1" };
const gif = require("./gif-core")({ T, U, where: "on this computer yet: Settings → Tools (Get it, or Choose a file… if it's already here)", jsRuntime: "node:" + process.execPath });

/* ---- the tools, what each is for, and where its official download is */
const TOOLS = [
  { key: "ffmpeg", name: "ffmpeg", for: "needed: reads the video and makes WebP, MP4 and APNG (and GIFs when gifski isn't here)", site: "https://ffmpeg.org", apt: "ffmpeg", get: WIN },
  { key: "gifski", name: "gifski", for: "the best-looking GIFs (optional)", site: "https://gif.ski", get: true },
  { key: "ytdlp", name: "yt-dlp", for: "only for Make GIFs from links", site: "https://github.com/yt-dlp/yt-dlp", get: true, links: true },
  { key: "magick", name: "ImageMagick", for: "only to open animated WebP files", site: "https://imagemagick.org", apt: "imagemagick", get: WIN },
];
const UA = { "User-Agent": "aGoldenGIF", Accept: "application/vnd.github+json" };
// a release's file matching re (several match: the one with the highest version number in its name)
async function ghAsset(repo, re, tag) {
  const r = await fetch("https://api.github.com/repos/" + repo + "/releases/" + (tag ? "tags/" + tag : "latest"), { headers: UA, signal: AbortSignal.timeout(20000) });
  if ((r.status === 403 || r.status === 429) && r.headers.get("x-ratelimit-remaining") === "0") { const t = new Date((Number(r.headers.get("x-ratelimit-reset")) || Date.now() / 1000 + 3600) * 1000); throw new Error("GitHub's hourly limit for this network is reached for now (60 asks an hour, shared by every app and browser here). Try again at " + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "."); }
  if (!r.ok) throw new Error("GitHub answered " + r.status + " for " + repo + ".");
  const ver = (n) => ((/(\d+(?:\.\d+)+)/.exec(n) || [, "0"])[1]).split(".").map((x) => x.padStart(5, "0")).join(".");
  const j = await r.json(), a = (j.assets || []).filter((x) => re.test(x.name)).sort((x, y) => (ver(x.name) < ver(y.name) ? 1 : -1))[0];
  if (!a) throw new Error("The newest " + repo + " release has no file for this computer.");
  const sha = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
  if (!sha) throw new Error("GitHub gives no SHA-256 for that file, so it can't be checked: it isn't downloaded.");
  return { url: a.browser_download_url, file: a.name, size: a.size, version: tag ? ((/(\d+(?:\.\d+)+)/.exec(a.name) || [, j.tag_name])[1]) : j.tag_name, host: "github.com/" + repo, sha256: sha[1].toLowerCase() };
}
/* Where each "Get it" download comes from: always the project's own GitHub releases */
const SOURCES = {
  // BtbN's ffmpeg builds, the newest stable release line, GPL (Windows); ffmpeg.exe and ffprobe.exe go into the shared aGolden tools folder
  ffmpeg: () => ghAsset("BtbN/FFmpeg-Builds", /^ffmpeg-n\d+\.\d+-latest-win64-gpl-\d+\.\d+\.zip$/, "latest").then((s) => Object.assign(s, { kind: "archive", want: { ["ffmpeg.exe"]: "ffmpeg.exe", ["ffprobe.exe"]: "ffprobe.exe" }, into: "ffmpeg" })),
  // gifski's release is one .tar.xz with a build for each system (win/gifski.exe, linux/gifski)
  gifski: () => ghAsset("ImageOptim/gifski", /^gifski-[\d.]+\.(tar\.xz|zip)$/).then((s) => Object.assign(s, { kind: "archive", want: WIN ? { "win/gifski.exe": "gifski.exe" } : { "linux/gifski": "gifski" }, into: "gifski" })),
  // yt-dlp: its own single program file
  ytdlp: () => ghAsset("yt-dlp/yt-dlp", WIN ? /^yt-dlp\.exe$/ : /^yt-dlp_linux$/).then((s) => Object.assign(s, { kind: "program", as: "yt-dlp" + X, into: "yt-dlp" })),
  // ImageMagick (Windows): its own installer opens
  magick: () => ghAsset("ImageMagick/ImageMagick", /^ImageMagick-[\d.-]+-Q16-HDRI-x64-dll\.exe$/).then((s) => Object.assign(s, { kind: "installer" })),
};
function toolList() {
  return TOOLS.map((t) => { const p = T[t.key](); return { key: t.key, name: t.name, for: t.for, site: t.site, path: p, how: tf.how(t.key), chosen: tf.chosen(t.key), looked: p ? [] : tf.looked(t.key), own: tf.how(t.key) === "own", links: !!t.links,
    get: t.get ? t.key : "", apt: !t.get && !WIN && t.apt ? "sudo apt install " + t.apt : "" }; });
}
// tool downloads go to Downloads/<this app's own name> tools (a test copy: "aGoldenGIF Test tools")
const toolDownloads = () => path.join(tf.dir(), ".downloads");      // inside the shared tools folder (never a folder in Downloads); emptied after each one
setImmediate(() => { try { fs.rmdirSync(path.join(app.getPath("downloads"), app.getName() + " tools")); } catch {} });      // the old download folder in Downloads, if it was left empty
const getting = new Map();
async function getTool(e, key) {
  const t = TOOLS.find((x) => x.key === key && x.get); if (!t) return { ok: false, error: "Not available here." };
  if (getting.has(key)) return { ok: false, error: "Already downloading." };
  getting.set(key, true);
  let part = "";
  const say = (pct, msg) => { try { e.sender.send("eng-tool-progress", key, pct, msg); } catch {} };
  try {
    const info = await SOURCES[key]();
    const dir = toolDownloads(); fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, info.file); part = file + ".part";
    const r = await fetch(info.url, { headers: { "User-Agent": "aGoldenGIF" }, redirect: "follow" });
    if (!r.ok) throw new Error("The download answered " + r.status + ".");
    const total = +r.headers.get("content-length") || info.size || 0, out = fs.createWriteStream(part), hash = crypto.createHash("sha256"), rd = r.body.getReader();
    let got = 0, last = -1;
    for (;;) { const { done, value } = await rd.read(); if (done) break; const b = Buffer.from(value); if (!out.write(b)) await new Promise((ok) => out.once("drain", ok)); hash.update(b); got += b.length; const p = total ? Math.floor((got * 100) / total) : 0; if (p !== last) { last = p; say(p, "Downloading…"); } }
    await new Promise((ok, no) => out.end((err) => (err ? no(err) : ok())));
    // checked before anything is opened or unpacked
    if (hash.digest("hex") !== info.sha256) throw new Error("The download doesn't match the SHA-256 GitHub gives for it. It was deleted.");
    fs.renameSync(part, file); part = "";
    const into = path.join(toolsDir(), info.into || key);
    if (info.kind === "installer") { await shell.openPath(file); return { ok: true, opened: file }; }      // its own installer opens: install it, then press Check again
    if (info.kind === "program") {
      fs.mkdirSync(into, { recursive: true }); const dest = path.join(into, info.as);
      fs.copyFileSync(file, dest + ".new"); if (!WIN) fs.chmodSync(dest + ".new", 0o755); fs.renameSync(dest + ".new", dest); fs.rmSync(file, { force: true });
      return { ok: true, done: true };
    }
    say(100, "Unpacking…");
    const tmp = into + ".new";
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    await agUnpack(file, tmp);
    // the wanted files: by their place in the download ("win/gifski.exe") or by name anywhere in it ("ffmpeg.exe")
    const found = {}, all = [];
    (function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else all.push(p); } })(tmp);
    for (const w of Object.keys(info.want)) {
      const parts = w.toLowerCase().split("/");
      found[w] = all.find((p) => { const q = path.relative(tmp, p).toLowerCase().split(path.sep); return q.slice(-parts.length).join("/") === parts.join("/"); });
    }
    const missing = Object.keys(info.want).filter((w) => !found[w]); if (missing.length) throw new Error(missing.join(" and ") + " wasn't in the download.");
    fs.rmSync(into, { recursive: true, force: true }); fs.mkdirSync(into, { recursive: true });
    for (const [w, as] of Object.entries(info.want)) { fs.renameSync(found[w], path.join(into, as)); if (!WIN) fs.chmodSync(path.join(into, as), 0o755); }
    const lic = all.filter((p) => fs.existsSync(p) && /^license(\.txt|\.md)?$/i.test(path.basename(p))).sort((a, b) => a.length - b.length)[0];
    if (lic) fs.renameSync(lic, path.join(into, "LICENSE.txt"));          // the tool's own licence stays next to it
    fs.rmSync(tmp, { recursive: true, force: true }); fs.rmSync(file, { force: true });
    return { ok: true, done: true };
  } catch (err) { if (part) { try { fs.rmSync(part, { force: true }); } catch {} } return { ok: false, error: String(err.message || err) }; }
  finally { getting.delete(key); }
}

/* ---- the jobs (gif-core.js), two at a time */
const WORK = () => path.join(os.tmpdir(), "aGoldenGIF-" + process.pid);
const uploads = new Map();       // id -> {file, name, size, temp}
const jobs = new Map();          // id -> job
const queue = []; let active = 0;
const newId = () => crypto.randomBytes(9).toString("hex");
function publicJob(j) {
  return { id: j.id, type: j.type, status: j.status, pct: Math.round(j.pct || 0), msg: j.msg || "", error: j.error || "",
    name: j.outName || "", size: j.outSize || 0, files: 1, result: j.result || null, at: j.at, label: j.label || "" };
}
function pump() {
  while (active < 2 && queue.length) {
    const j = queue.shift(); if (j.status !== "queued") continue;
    active++; j.status = "working";
    const api = { dir: j.dir, pct: (p) => { j.pct = Math.max(0, Math.min(100, p)); }, msg: (m) => { j.msg = m; }, log: () => {}, cancelled: () => j.status === "cancelled",
      run: (file, args, o) => U.run(file, args, Object.assign({ job: j }, o || {}, file === T.ytdlp() ? { env: YT_ENV } : {})) };
    Promise.resolve().then(() => gif.runJob(j, api)).then((r) => {
      if (j.status === "cancelled") return;
      if (!r || !r.file || !fs.existsSync(r.file)) throw new Error((r && r.error) || "Nothing came out of that. Try another format.");
      j.outFile = r.file; j.outName = r.name || path.basename(r.file); j.outMime = r.mime || ""; j.outSize = fs.statSync(r.file).size; j.result = r.result || null;
      j.status = "done"; j.pct = 100; j.msg = "";
    }).catch((e) => { if (j.status === "cancelled") return; j.status = "error"; j.error = String((e && e.message) || e || "It failed.").slice(0, 600); })
      .finally(() => { active--; for (const p of j.procs) U.killTree(p); pump(); });
  }
}
async function addJob(body) {
  if (body && body.type === "source" && body.url && !linksOn) throw new Error("Making GIFs from links is off (Settings → Links).");
  const p = await gif.prepareJob(body || {}, { upload: (id) => uploads.get(String(id)) || null, job: (id) => { const j = jobs.get(String(id)); return j && j.status === "done" ? j : null; } });
  const j = { id: newId(), type: p.type, label: String(p.label || "").slice(0, 200), status: "queued", pct: 0, msg: "Waiting for its turn…", at: Date.now(), procs: new Set(), data: p.data, uploadId: body.upload ? String(body.upload) : "" };
  j.dir = path.join(WORK(), j.id); fs.mkdirSync(j.dir, { recursive: true });
  jobs.set(j.id, j); queue.push(j); pump();
  return publicJob(j);
}
function dropJob(id) {
  const j = jobs.get(String(id)); if (!j) return false;
  j.status = j.status === "done" ? "gone" : "cancelled";
  for (const p of j.procs) U.killTree(p);
  jobs.delete(j.id);
  setTimeout(() => { try { fs.rmSync(j.dir, { recursive: true, force: true }); } catch {} }, 1500);
  return true;
}
function dropUpload(id) { const u = uploads.get(String(id)); if (!u) return; uploads.delete(String(id)); if (u.temp) fs.rm(u.file, { force: true }, () => {}); }
let linksOn = false;

/* ---- finished files, for the page's <video> and <img> and for saving: agif://job/<id>/<name> (only this app's own jobs) */
protocol.registerSchemesAsPrivileged([{ scheme: "agif", privileges: { standard: true, secure: true, stream: true, supportFetchAPI: true } }]);
function fileOf(url) {
  const m = /^agif:\/\/job\/([0-9a-f]+)\//.exec(String(url || "")); const j = m && jobs.get(m[1]);
  return j && j.status === "done" && j.outFile && fs.existsSync(j.outFile) ? j : null;
}
function serve(req) {
  const j = fileOf(req.url); if (!j) return new Response("Not here", { status: 404 });
  const size = fs.statSync(j.outFile).size, type = j.outMime || "application/octet-stream";
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
  const stream = (a, b) => require("stream").Readable.toWeb(fs.createReadStream(j.outFile, { start: a, end: b }));
  if (m && size) {
    let a = m[1] === "" ? Math.max(0, size - +m[2]) : +m[1], b = m[1] !== "" && m[2] !== "" ? Math.min(+m[2], size - 1) : size - 1;
    if (a > b || a >= size) return new Response(null, { status: 416, headers: { "Content-Range": "bytes */" + size } });
    return new Response(stream(a, b), { status: 206, headers: { "Content-Type": type, "Content-Length": String(b - a + 1), "Content-Range": `bytes ${a}-${b}/${size}`, "Accept-Ranges": "bytes" } });
  }
  return new Response(stream(0, Math.max(0, size - 1)), { headers: { "Content-Type": type, "Content-Length": String(size), "Accept-Ranges": "bytes" } });
}
/** For saving: the finished file behind an agif:// link, or null. */
exports.fileFor = (url) => { const j = fileOf(url); return j ? j.outFile : null; };

exports.setup = function () {
  app.whenReady().then(() => protocol.handle("agif", serve));
  app.on("will-quit", () => { for (const j of jobs.values()) for (const p of j.procs) U.killTree(p); try { fs.rmSync(WORK(), { recursive: true, force: true }); } catch {} });
  ipcMain.handle("gif-upload-path", (_e, file, name) => {
    file = String(file || ""); let st; try { st = fs.statSync(file); } catch { return { ok: false, error: "That file isn't there any more." }; }
    if (!st.isFile()) return { ok: false, error: "That isn't a file." };
    const id = newId(); uploads.set(id, { file, name: String(name || path.basename(file)), size: st.size }); return { ok: true, id };
  });
  // a file the page has but that isn't in a folder (pasted, or dropped from a browser): it's handed over in parts
  ipcMain.handle("gif-upload-start", (_e, name) => { const id = newId(); fs.mkdirSync(path.join(WORK(), "in"), { recursive: true });
    const file = path.join(WORK(), "in", id + path.extname(String(name || "")).replace(/[^.\w]/g, "").slice(0, 10)); fs.writeFileSync(file, "");
    uploads.set(id, { file, name: String(name || "file"), size: 0, temp: true, open: true }); return { ok: true, id }; });
  ipcMain.handle("gif-upload-part", (_e, id, buf) => { const u = uploads.get(String(id)); if (!u || !u.open) return { ok: false }; const b = Buffer.from(buf); fs.appendFileSync(u.file, b); u.size += b.length; return { ok: true, got: u.size }; });
  ipcMain.handle("gif-upload-end", (_e, id) => { const u = uploads.get(String(id)); if (u) u.open = false; return { ok: !!u }; });
  ipcMain.handle("gif-job-add", async (_e, body) => { try { return { ok: true, job: await addJob(body) }; } catch (err) { return { ok: false, error: String(err.message || err) }; } });
  ipcMain.handle("gif-job-get", (_e, id) => { const j = jobs.get(String(id)); return j ? { ok: true, job: publicJob(j) } : { ok: false, gone: true }; });
  ipcMain.handle("gif-job-cancel", (_e, id) => { const j = jobs.get(String(id)); if (j && (j.status === "queued" || j.status === "working")) { j.status = "cancelled"; for (const p of j.procs) U.killTree(p); } return true; });
  ipcMain.handle("gif-job-drop", (_e, id) => { const j = jobs.get(String(id)); if (j && j.uploadId) dropUpload(j.uploadId); return dropJob(id); });
  ipcMain.handle("gif-links", (_e, on) => { linksOn = !!on; return linksOn; });
  ipcMain.handle("eng-tools", () => toolList());
  ipcMain.handle("eng-tool-info", async (_e, key) => { try { return Object.assign({ ok: true, folder: "the aGolden tools folder (" + tf.dir() + ")" }, await SOURCES[String(key)]()); } catch (err) { return { ok: false, error: String(err.message || err) }; } });
  ipcMain.handle("eng-tool-get", (e, key) => getTool(e, String(key)));
  ipcMain.handle("eng-tool-site", (_e, key) => { const t = TOOLS.find((x) => x.key === key); if (t) shell.openExternal(t.site); });
};
