import fs from "fs";
import path from "path";

const src = process.argv[2];
if (!src) {
  console.error("Usage: node scripts/save-batch.mjs <cdp-json>");
  process.exit(1);
}

const j = JSON.parse(fs.readFileSync(src, "utf8"));
const val = j.result?.result?.value || j.result?.value || j.value;
if (!val || typeof val !== "object") {
  console.error("No value in CDP payload");
  process.exit(1);
}

let ok = 0;
let fail = 0;
for (const [localPath, data] of Object.entries(val)) {
  if (!data?.ok || !data.b64) {
    console.log("FAIL", localPath, data?.status || data?.error || "unknown");
    fail += 1;
    continue;
  }
  const full = path.join("public", localPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, Buffer.from(data.b64, "base64"));
  console.log("OK", full, data.size);
  ok += 1;
}
console.log(`done ok=${ok} fail=${fail}`);
