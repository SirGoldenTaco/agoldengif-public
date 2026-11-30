/* aGoldenGIF: how the page reaches desktop/gif-engine.js (api, uploadFile, waitJob, fileLink), where the GIFs are made
 * on this computer; nothing here talks to the internet. */
"use strict";
(function () {
  if (!(window.APPCFG && APPCFG.local && window.native && window.native.gifJobAdd)) return;
  window.LOCAL = true;
  const N = window.native;
  if (typeof window.ApiError !== "function") window.ApiError = class ApiError extends Error { constructor(msg, status, body) { super(msg); this.status = status; this.body = body; } };
  const no = (msg, status) => { throw new ApiError(msg, status || 400); };
  window.api = async function (p, opts) {
    opts = opts || {}; const method = opts.method || (opts.body ? "POST" : "GET");
    let m;
    if (p === "/jobs" && method === "POST") { const r = await N.gifJobAdd(opts.body || {}); if (!r || !r.ok) no((r && r.error) || "It didn't start."); return { job: r.job }; }
    if ((m = /^\/jobs\/([0-9a-f]+)\/cancel$/.exec(p))) { await N.gifJobCancel(m[1]); return { ok: true }; }
    if ((m = /^\/jobs\/([0-9a-f]+)$/.exec(p))) {
      if (method === "DELETE") { await N.gifJobDrop(m[1]); return { ok: true }; }
      const r = await N.gifJobGet(m[1]); if (!r || !r.ok) no("Load the video again first.", 404); return { job: r.job };
    }
    no("That isn't done on this computer.", 404);
  };
  window.uploadFile = async function (file, onPct, signal) {
    const where = N.pathOf(file);
    if (where) { const r = await N.gifUploadPath(where, file.name); if (!r || !r.ok) no((r && r.error) || "That file can't be read."); if (onPct) onPct(100); return r.id; }
    const s = await N.gifUploadStart(file.name), part = 8 * 1048576;      // not in a folder (pasted): handed over in parts
    for (let at = 0; at < file.size; at += part) {
      if (signal && signal.aborted) throw new DOMException("Cancelled", "AbortError");
      await N.gifUploadPart(s.id, await file.slice(at, at + part).arrayBuffer());
      if (onPct) onPct(Math.min(100, ((at + part) / file.size) * 100));
    }
    await N.gifUploadEnd(s.id); return s.id;
  };
  window.waitJob = async function (id, onUpdate, signal) {
    for (;;) {
      if (signal && signal.aborted) throw new DOMException("Cancelled", "AbortError");
      const j = (await api("/jobs/" + id)).job;
      if (onUpdate) onUpdate(j);
      if (j.status === "done") return j;
      if (j.status === "error") throw new ApiError(j.error || "It failed.", 500);
      if (j.status === "cancelled" || j.status === "gone") throw new DOMException("Cancelled", "AbortError");
      await new Promise((r) => setTimeout(r, j.status === "queued" ? 500 : 300));
    }
  };
  window.fileLink = async function (jobId) { const j = (await api("/jobs/" + jobId)).job; return "agif://job/" + jobId + "/" + encodeURIComponent(j.name || "file"); };
})();
