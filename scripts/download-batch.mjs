import fs from "fs";
import path from "path";

const urls = JSON.parse(fs.readFileSync("scripts/remote-urls.json", "utf8"));
const images = urls.filter((u) => !u.endsWith(".mp4"));
const videos = urls.filter((u) => u.endsWith(".mp4"));

fs.writeFileSync("scripts/remote-images.json", JSON.stringify(images, null, 2));
fs.writeFileSync("scripts/remote-videos.json", JSON.stringify(videos, null, 2));

const batches = [];
for (let i = 0; i < images.length; i += 6) {
  batches.push(images.slice(i, i + 6));
}
fs.writeFileSync("scripts/remote-batches.json", JSON.stringify(batches, null, 2));
console.log("images", images.length, "videos", videos.length, "batches", batches.length);
