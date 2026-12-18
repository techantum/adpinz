const fs = require("fs");
const path = require("path");

const input = process.argv[2];
const output = process.argv[3];
const json = JSON.parse(fs.readFileSync(input, "utf8"));
const html = json.html;
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, html);

const dataUris = [...html.matchAll(/data:image\/[^"' )\s]+/g)].length;
const imgSrcs = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)].map((m) => m[1]);
const uniqueImgs = [...new Set(imgSrcs)];
console.log("html length", html.length);
console.log("data uris", dataUris);
console.log("img count", imgSrcs.length, "unique", uniqueImgs.length);
console.log(
  "sample imgs",
  uniqueImgs.slice(0, 20).map((s) => s.slice(0, 140))
);
const bodyStart = html.indexOf("<body");
console.log(html.slice(bodyStart, bodyStart + 12000));
