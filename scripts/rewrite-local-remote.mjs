import fs from "fs";
import path from "path";

const root = process.cwd();
const remoteRoot = path.join(root, "public", "remote");

function listFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) listFiles(full, out);
    else out.push(full);
  }
  return out;
}

const localFiles = listFiles(remoteRoot).map((f) =>
  "/" + path.relative(path.join(root, "public"), f).replace(/\\/g, "/")
);
const localSet = new Set(localFiles.map((f) => f.toLowerCase()));

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|js|jsx|mjs|css|md|json)$/.test(ent.name)) out.push(p);
  }
  return out;
}

const targets = [
  ...walk(path.join(root, "lib")),
  ...walk(path.join(root, "app")),
  ...walk(path.join(root, "components")),
];

const urlRe =
  /https?:\/\/(?:www\.)?mysticpr\.com\/wp-content\/uploads\/([^"'`\s)>\]]+)/g;

let filesChanged = 0;
let replacements = 0;
const missing = new Set();

for (const full of targets) {
  let text = fs.readFileSync(full, "utf8");
  let changed = false;
  text = text.replace(urlRe, (fullUrl, uploadPath) => {
    const cleaned = String(uploadPath).split("?")[0].replace(/[.,;]+$/, "");
    const remotePath = `/remote/${cleaned}`;
    if (localSet.has(remotePath.toLowerCase())) {
      replacements += 1;
      changed = true;
      return remotePath;
    }
    missing.add(fullUrl.replace(/[.,;]+$/, ""));
    return fullUrl;
  });
  if (changed) {
    fs.writeFileSync(full, text);
    filesChanged += 1;
    console.log("updated", path.relative(root, full));
  }
}

console.log(
  JSON.stringify(
    {
      filesChanged,
      replacements,
      localCount: localFiles.length,
      stillMissing: [...missing].sort(),
    },
    null,
    2
  )
);
