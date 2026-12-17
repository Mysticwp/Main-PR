import fs from "fs";

const paths = JSON.parse(fs.readFileSync("scripts/remaining-paths.json", "utf8"));

const expr = `(async () => {
  const paths = ${JSON.stringify(paths)};
  window.__pack = window.__pack || {};
  async function toWebp(url, maxW) {
    const r = await fetch(url);
    if (!r.ok) return { ok:false, status:r.status };
    const blob = await r.blob();
    const bmp = await createImageBitmap(blob);
    const scale = Math.min(1, maxW / bmp.width);
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    c.getContext('2d').drawImage(bmp, 0, 0, w, h);
    bmp.close();
    const dataUrl = c.toDataURL('image/webp', 0.8);
    return { ok:true, size: dataUrl.length, b64: dataUrl.split(',')[1] };
  }
  let ok=0, fail=0;
  for (const p of paths) {
    const local = 'remote' + p.replace('/wp-content/uploads','')
      .replace(/\\.(jpe?g|png)$/i, '.webp');
    if (window.__pack[local]?.ok) { ok++; continue; }
    try {
      const res = await toWebp(p, 1100);
      window.__pack[local] = res;
      if (res.ok) ok++; else fail++;
    } catch (e) {
      window.__pack[local] = { ok:false, error:String(e) };
      fail++;
    }
  }
  return { ok, fail, total: Object.keys(window.__pack).length, keys: Object.keys(window.__pack).filter(k => window.__pack[k]?.ok) };
})()`;

fs.writeFileSync("scripts/browser-dl-expr.js", expr);
console.log("expr chars", expr.length);
