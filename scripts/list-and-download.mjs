import fs from "fs";
import path from "path";
import https from "https";
import http from "http";

const root = process.cwd();
const re =
  /https?:\/\/(?:www\.)?mysticpr\.com\/wp-content\/uploads\/[^"'`\s)>\]]+/g;

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(ent.name)) out.push(p);
  }
  return out;
}

const files = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
];

const urls = new Set();
for (const f of files) {
  const text = fs.readFileSync(f, "utf8");
  let m;
  while ((m = re.exec(text))) {
    urls.add(m[0].replace(/[.,;]+$/, ""));
  }
}

const list = [...urls].sort();
fs.writeFileSync(
  path.join(root, "scripts", "_remote-urls.txt"),
  list.join("\n")
);
console.log("unique urls", list.length);

function toLocal(url) {
  const u = new URL(url);
  const rel = u.pathname.replace(/^\/wp-content\/uploads\//, "");
  return path.join("public", "remote", rel);
}

function fetchBinary(url) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith("https") ? https : http;
    const req = mod.get(
      url,
      {
        headers: {
          Referer: "https://mysticpr.com/",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
          Accept: "*/*",
        },
        timeout: 45000,
      },
      (res) => {
        if (
          res.statusCode >= 300 &&
          res.statusCode < 400 &&
          res.headers.location
        ) {
          fetchBinary(new URL(res.headers.location, url).href)
            .then(resolve)
            .catch(reject);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`HTTP ${res.statusCode}`));
          res.resume();
          return;
        }
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => resolve(Buffer.concat(chunks)));
      }
    );
    req.on("error", reject);
    req.on("timeout", () => {
      req.destroy();
      reject(new Error("timeout"));
    });
  });
}

const concurrency = 4;
let ok = 0;
let fail = 0;
let skip = 0;
const failures = [];

async function worker(queue) {
  while (queue.length) {
    const url = queue.shift();
    const local = toLocal(url);
    if (fs.existsSync(local) && fs.statSync(local).size > 2000) {
      skip += 1;
      console.log("SKIP", local);
      continue;
    }
    try {
      const buf = await fetchBinary(url);
      if (buf.length < 200) throw new Error(`too small ${buf.length}`);
      fs.mkdirSync(path.dirname(local), { recursive: true });
      fs.writeFileSync(local, buf);
      ok += 1;
      console.log("OK", local, buf.length);
    } catch (e) {
      fail += 1;
      failures.push({ url, error: String(e.message || e) });
      console.log("FAIL", url, e.message || e);
    }
  }
}

const queue = [...list];
await Promise.all(
  Array.from({ length: concurrency }, () => worker(queue))
);

fs.writeFileSync(
  path.join(root, "scripts", "_download-failures.json"),
  JSON.stringify(failures, null, 2)
);
console.log(JSON.stringify({ ok, fail, skip, total: list.length }, null, 2));
