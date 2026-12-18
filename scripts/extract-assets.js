const fs = require("fs");
const path = require("path");

const htmlPath = process.argv[2];
const imagesDir = process.argv[3] || "d:/Projects/Adpinz/public/images";
const html = fs.readFileSync(htmlPath, "utf8");

fs.mkdirSync(imagesDir, { recursive: true });

const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)];
let saved = 0;
for (const match of imgTags) {
  const tag = match[0];
  const src = (tag.match(/\ssrc=["']([^"']+)["']/) || [])[1];
  const original = (tag.match(/data-stitch-original-src=["']([^"']+)["']/) || [])[1];
  if (!src || !src.startsWith("data:image") || !original) continue;
  const fileName = path.basename(original.split("===").pop());
  const dest = path.join(imagesDir, fileName);
  if (fs.existsSync(dest)) continue;
  const comma = src.indexOf(",");
  const buf = Buffer.from(src.slice(comma + 1), "base64");
  fs.writeFileSync(dest, buf);
  saved += 1;
  console.log("saved", fileName, buf.length);
}

const bgMatches = [
  ...html.matchAll(
    /url\(["']?(data:image\/[^"')]+)["']?\)[^}]*data-stitch-original-src=["']([^"']+)["']/g
  ),
];
console.log("bg matches", bgMatches.length);

const originalFiles = [
  ...new Set(
    [...html.matchAll(/data-stitch-original-src=["']([^"']+)["']/g)].map((m) =>
      path.basename(m[1].split("===").pop())
    )
  ),
];
console.log("original files", originalFiles);
console.log("saved", saved);
