const fs = require("fs");
const html = fs.readFileSync(
  "d:/Projects/Adpinz/reference-ui/screens/provider-dashboard.html",
  "utf8"
);

const imgTags = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
console.log("IMG TAGS:");
for (const tag of imgTags) {
  const src = (tag.match(/src=["']([^"']+)["']/) || [])[1] || "";
  console.log("---");
  console.log("src prefix:", src.slice(0, 80), "len", src.length);
  console.log("attrs:", tag.replace(/src=["'][^"']+["']/, 'src="..."').slice(0, 300));
}

const dataUriIdx = html.indexOf("data:image");
console.log("first data uri index", dataUriIdx);
if (dataUriIdx >= 0) {
  console.log(html.slice(dataUriIdx, dataUriIdx + 120));
}

const hashRefs = [...html.matchAll(/[a-f0-9]{16}===([^"' )\s]+)/g)].map((m) => m[1]);
console.log("hash refs", [...new Set(hashRefs)]);

const styleIdx = html.indexOf("data:image");
const scriptStart = html.lastIndexOf("<script");
console.log("last script at", scriptStart, "html length", html.length);
console.log("tail snippet", html.slice(-1500).replace(/data:image\/[a-zA-Z+]+;base64,[A-Za-z0-9+/=]+/g, "DATAURI"));

const bodyEnd = html.lastIndexOf("</body>");
const body = html.slice(html.indexOf("<body"), bodyEnd);
const bodyNoData = body.replace(/data:image\/[a-zA-Z+]+;base64,[A-Za-z0-9+/=]+/g, "DATAURI");
console.log("body length", body.length, "without data", bodyNoData.length);
fs.writeFileSync("d:/Projects/Adpinz/reference-ui/screens/provider-dashboard.body.html", bodyNoData);
console.log("wrote body without data uris");
