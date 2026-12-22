// Mengisi tag pratinjau WhatsApp/Telegram/FB (judul, deskripsi, foto) per undangan.
// Crawler WhatsApp tidak menjalankan JavaScript, jadi tag harus ada di HTML dari server.
const PROJECT = "undangandigital-a7244"; // ganti kalau projectId Firebase berubah

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const str = (f) => (f && f.stringValue) || "";
const map = (f) => (f && f.mapValue && f.mapValue.fields) || {};

// Cloudflare Pages Function. Simpan sebagai functions/index-tamu.js
export async function onRequest(context) {
  const { request } = context;
  const res = await context.next();
  const url = new URL(request.url);
  const slug = url.searchParams.get("u") || "";
  const type = res.headers.get("content-type") || "";
  if (!/^[a-z0-9-]{1,80}$/i.test(slug) || !type.includes("text/html")) return res;

  try {
    const r = await fetch(
      `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/undangan/${encodeURIComponent(slug)}`
    );
    if (!r.ok) return res;
    const doc = await r.json();
    const inv = map((doc.fields || {}).inv);
    const form = map((doc.fields || {}).form);
    const og = map(inv.og);

    const n1 = str(inv.n1), n2 = str(inv.n2);
    const jenis = str(inv.jenis) || "pernikahan";
    const nama = n2 ? `${n1} & ${n2}` : n1;
    const title = str(og.t) || `Undangan ${jenis[0].toUpperCase() + jenis.slice(1)} ${nama}`.trim();
    const to = (url.searchParams.get("to") || "").slice(0, 60);
    const baseDesc = str(og.d) || "Kami mengundang Anda untuk hadir di hari bahagia kami.";
    const desc = to ? `Kepada Yth. ${to}. ${baseDesc}` : baseDesc;

    let img = str(og.i) || str(inv.cover) || str(form.og_img) || str(form.cover);
    if (/^https:\/\//.test(img)) {
      // Cloudinary: kecilkan jadi 1200x630 supaya cepat dimuat WhatsApp
      img = img.replace(/(res\.cloudinary\.com\/[^/]+\/image\/upload\/)(v\d+\/)/, "$1c_fill,w_1200,h_630,q_auto,f_jpg/$2");
    } else img = "";

    const tags =
      `<meta property="og:type" content="website">` +
      `<meta property="og:title" content="${esc(title)}">` +
      `<meta property="og:description" content="${esc(desc)}">` +
      `<meta property="og:url" content="${esc(url.origin + url.pathname + "?u=" + slug)}">` +
      (img
        ? `<meta property="og:image" content="${esc(img)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:image" content="${esc(img)}">`
        : "") +
      `<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">`;

    let html = await res.text();
    html = html
      .replace(/<meta property="og:[^>]*>/g, "")
      .replace(/<meta name="twitter:[^>]*>/g, "")
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
      .replace("</head>", tags + "</head>");

    const h = new Headers(res.headers);
    h.delete("content-length");
    h.set("cache-control", "public, max-age=0, must-revalidate");
    return new Response(html, { status: res.status, headers: h });
  } catch (e) {
    return res;
  }
}
