import fs from "fs";
import path from "path";

const files = [];
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (["node_modules", ".next", ".git", "scripts"].includes(e.name)) continue;
      walk(p);
    } else if (/\.(tsx?|jsx?|css|json)$/.test(e.name)) files.push(p);
  }
}
walk(".");

const urls = new Set();
const re = /https:\/\/mysticpr\.com\/wp-content\/[^"'\\\s)]+/g;
for (const f of files) {
  const t = fs.readFileSync(f, "utf8");
  let m;
  while ((m = re.exec(t))) urls.add(m[0].replace(/\\+$/, ""));
}
const list = [...urls].sort();
fs.writeFileSync("scripts/remote-urls.json", JSON.stringify(list, null, 2));
console.log("unique", list.length);
