// Serves the static site from Cloudflare assets and adds HTTP Range support
// for videos (Safari/iOS will not play <video> without 206 responses).
// Only /videos/*, /reels/*, /instagram/* and /proposition-commerciale/* run this code (see run_worker_first in wrangler.jsonc).

import SIZES from './sizes.json';

export default {
  async fetch(request, env) {
    let res = await env.ASSETS.fetch(request);
    if (new URL(request.url).pathname.startsWith('/proposition-commerciale/')) {
      res = new Response(res.body, res);
      res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    const range = request.headers.get('Range');
    if (!range || res.status !== 200 || !res.body) return withAcceptRanges(res);

    const path = decodeURIComponent(new URL(request.url).pathname);
    const size = Number(res.headers.get('Content-Length')) || SIZES[path] || 0;
    const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!size || !m || (m[1] === '' && m[2] === '')) return withAcceptRanges(res);

    let start, end;
    if (m[1] === '') {
      start = Math.max(0, size - Number(m[2]));
      end = size - 1;
    } else {
      start = Number(m[1]);
      end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1);
    }
    if (start > end || start >= size) {
      res.body.cancel();
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }

    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    if (!headers.get('Cache-Control')) {
      headers.set('Cache-Control', 'public, max-age=2592000');
    }
    headers.set('X-Content-Type-Options', 'nosniff');
    return new Response(slice(res.body, start, end + 1), { status: 206, headers });
  },
};

function withAcceptRanges(res) {
  const r = new Response(res.body, res);
  if (!r.headers.get('Accept-Ranges')) r.headers.set('Accept-Ranges', 'bytes');
  if (!r.headers.get('X-Content-Type-Options')) r.headers.set('X-Content-Type-Options', 'nosniff');
  return r;
}

// Pass through only bytes [start, endExcl) of a stream.
function slice(body, start, endExcl) {
  const reader = body.getReader();
  let pos = 0;
  return new ReadableStream({
    async pull(ctrl) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) return ctrl.close();
        const chunkStart = pos;
        pos += value.byteLength;
        const s = Math.max(start - chunkStart, 0);
        const e = Math.min(endExcl - chunkStart, value.byteLength);
        if (s < e) ctrl.enqueue(value.subarray(s, e));
        if (pos >= endExcl) {
          reader.cancel();
          return ctrl.close();
        }
        if (s < e) return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}
