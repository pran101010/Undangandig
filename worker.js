import { onRequest } from "./functions/index-tamu.js";

const ROOT = "pranproject.my.id";
const BUKAN_ACARA = ["www", "toko", "admin", "poroskaki", "dashboardpran"]; // subdomain yang bukan nama acara

// pras-febi.pranproject.my.id/Wido -> undangan "pras-febi" untuk tamu "Wido"
async function subUndangan(request, env, url, slug) {
  const path = url.pathname;
  const eks = path.match(/^\/eksklusif(?:\/([^/]*))?\/?$/i);
  if (eks) {
    let n = (eks[1] || "").replace(/\+/g, " ");
    try { n = decodeURIComponent(n); } catch (e) {}
    const qs = JSON.stringify("?" + new URLSearchParams({ u: slug, to: n })).replace(/</g, "\\u003c");
    const res = await env.ASSETS.fetch(new Request(new URL("/eksklusif.html", url)));
    const html = (await res.text()).replace('<meta charset="utf-8">', (x) => x + `<script>window.QS=${qs}</script>`);
    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
  }
  if (/\.(js|css|html|png|jpe?g|webp|gif|svg|ico|json|txt|mp3|mp4|woff2?)$/i.test(path)) return env.ASSETS.fetch(request);
  const t = new URL("/index-tamu.html", url);
  t.search = url.search;
  t.searchParams.set("u", slug);
  let nama = path.slice(1).replace(/\/$/, "").replace(/\+/g, " ");
  try { nama = decodeURIComponent(nama); } catch (e) {}
  if (nama) t.searchParams.set("to", nama);
  const req = new Request(t, { method: request.method });
  const res = await onRequest({ request: req, next: () => env.ASSETS.fetch(req) });
  const qs = JSON.stringify(t.search).replace(/</g, "\\u003c");
  const html = (await res.text()).replace(/<meta charset="?utf-8"?>/i, (x) => x + `<script>window.QS=${qs}</script>`);
  const h = new Headers(res.headers);
  h.delete("content-length");
  h.delete("etag");
  return new Response(html, { status: res.status, headers: h });
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const asli = url.pathname;
    const sub = url.hostname.endsWith("." + ROOT) ? url.hostname.slice(0, -ROOT.length - 1) : "";
    if (/^[a-z0-9-]+$/.test(sub) && !BUKAN_ACARA.includes(sub)) return subUndangan(request, env, url, sub);
    // /undangan/nama-acara/Nama+Tamu
    const m = asli.match(/^\/[a-z0-9-]+\/([a-z0-9-]+)(?:\/([^/]*))?\/?$/i);
    if (m) {
      const t = new URL("/index-tamu.html", url);
      t.searchParams.set("u", m[1]);
      if (m[2]) {
        let nama = m[2].replace(/\+/g, " ");
        try { nama = decodeURIComponent(nama); } catch (e) {}
        t.searchParams.set("to", nama);
      }
      return Response.redirect(t.href, 302);
    }
    // Satu kata (tanpa titik): ada k = pemilik acara, ada u/d = tamu
    if (/^\/[a-z0-9-]+\/?$/i.test(asli) && asli !== "/index-tamu") {
      const q = url.searchParams;
      url.pathname = !q.has("k") && (q.has("u") || q.has("d")) ? "/index-tamu.html" : "/index-pemilik.html";
    }
    // Domain utama = halaman deskripsi; admin (dan alamat lain) = panel master
    if (asli === "/") url.pathname = url.hostname === ROOT || url.hostname === "www." + ROOT ? "/deskripsi.html" : "/index.html";
    if (asli === "/index-tamu") url.pathname = "/index-tamu.html";
    const req = url.pathname === asli ? request : new Request(url, request);
    const next = () => env.ASSETS.fetch(req);
    return url.pathname === "/index-tamu.html" ? onRequest({ request: req, next }) : next();
  },
};
