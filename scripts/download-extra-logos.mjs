import fs from "fs";
import path from "path";
import https from "https";

const extras = [
  "2024/11/Logos-Resize-BW-01.png",
  "2024/11/Logos-Resize-BW-02.png",
  "2024/11/Logos-Resize-BW-03.png",
  "2024/11/Logos-Resize-BW-04.png",
  "2024/11/Logos-Resize-BW-05.png",
  "2024/11/Logos-Resize-BW-06.png",
  "2024/11/Logos-Resize-BW-07.png",
  "2024/11/Logos-Resize-BW-08.png",
  "2024/11/Logos-Resize-BW-09.png",
  "2024/11/Logos-Resize-BW-10.png",
  "2024/11/Logos-Resize-BW-11.png",
  "2024/11/Logos-Resize-BW-16.png",
  "2024/11/Logos-Resize-BW-18.png",
  "2024/11/Logos-Resize-BW-19.png",
  "2024/11/Logos-Resize-BW-20.png",
  "2024/11/All-Logos-12.jpg",
  "2024/11/1.png",
  "2024/11/2.png",
  "2024/11/3.png",
  "2024/11/4.png",
  "2024/11/5.png",
  "2024/11/6.png",
  "2024/11/7.png",
  "2024/11/8.png",
  "2024/11/9.png",
  "2024/11/10.png",
  "2024/11/11.png",
  "2024/11/12.png",
  "2024/11/Ivan-Russian.png",
  "2024/11/Maria-Russian.png",
  "2024/11/Karim-Belarus.jpg",
  "2024/11/Miral-Belarus.jpg",
  "2025/01/Empire.jpg",
  "2025/01/Habtoor.jpg",
  "2025/01/Indian.jpg",
  "2025/01/JSS.jpg",
  "2025/01/Khaleej-Pack.jpg",
  "2025/01/SNH.jpg",
];

function fetchBinary(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(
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
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          fetchBinary(new URL(res.headers.location, url).href).then(resolve).catch(reject);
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

let ok = 0;
let fail = 0;
for (const rel of extras) {
  const local = path.join("public", "remote", rel);
  if (fs.existsSync(local) && fs.statSync(local).size > 2000) {
    console.log("SKIP", local);
    continue;
  }
  const url = `https://mysticpr.com/wp-content/uploads/${rel}`;
  try {
    const buf = await fetchBinary(url);
    fs.mkdirSync(path.dirname(local), { recursive: true });
    fs.writeFileSync(local, buf);
    ok += 1;
    console.log("OK", local, buf.length);
  } catch (e) {
    fail += 1;
    console.log("FAIL", url, e.message || e);
  }
}
console.log({ ok, fail });
