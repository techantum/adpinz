const fs = require("fs");

const file = process.argv[2];
const raw = fs.readFileSync(file, "utf8");
const prefix = '{"html":"';
if (!raw.startsWith(prefix)) {
  console.log("unexpected prefix", raw.slice(0, 40));
  process.exit(1);
}

let s = raw.slice(prefix.length);
const truncIdx = s.lastIndexOf("…[truncated");
if (truncIdx >= 0) s = s.slice(0, truncIdx);
if (s.endsWith('"}')) s = s.slice(0, -2);

let html;
try {
  html = JSON.parse('"' + s.replace(/\\?$/, "") + '"');
} catch (err) {
  // Recover by decoding as much as possible.
  const safe = s.replace(/\\u[0-9a-fA-F]{0,3}$/, "").replace(/\\$/, "");
  html = JSON.parse('"' + safe + '"');
}

const stripped = html.replace(
  /data:image\/[a-zA-Z+]+;base64,[A-Za-z0-9+/=]*/g,
  "DATAURI"
);
console.log("recovered html length", html.length);
console.log("stripped length", stripped.length);
console.log("has </html>", html.includes("</html>"));
console.log("has </body>", html.includes("</body>"));
console.log("title", (html.match(/<title>([^<]+)/) || [])[1]);
console.log("tail", stripped.slice(-400));
const out = process.argv[3];
if (out) {
  fs.writeFileSync(out, stripped);
  console.log("wrote", out);
}
