import fs from "node:fs";
import path from "node:path";

const ROOT = "d:/Projects/Adpinz";
const OUT = path.join(ROOT, "public/stitch-scripts");

const FILES = [
  ["admin-cms.html", "admin-cms.js"],
  ["admin-roles.html", "admin-roles.js"],
  ["admin-catalog.html", "admin-catalog.js"],
];

const HREF_REPLACEMENTS = [
  [/(\.\.\/)+admin-catalog\/AdminCatalog\.html/g, "/admin/catalog"],
  [/(\.\.\/)+admin-dashboard\/AdminDashboard\.html/g, "/admin/dashboard"],
  [/(\.\.\/)+home\/AdpinzHome\.html/g, "/"],
  [/(\.\.\/)+services-list\/ServicesList\.html/g, "/services"],
];

function extractScript(html) {
  const matches = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)];
  const pageScripts = matches.filter((match) => !/tailwind-config/i.test(match[1] || ""));
  const last = pageScripts.at(-1);
  if (!last) throw new Error("No page script found");
  return { attrs: last[1] || "", code: last[2] };
}

function stripSidebar(code) {
  return code
    .replace(
      /const toggleBtn = document\.getElementById\('sidebar-toggle'\);[\s\S]*?if \(backdrop && sidebar\) \{[\s\S]*?\n {6}\}\n/,
      ""
    )
    .replace(
      /var sidebar = document\.getElementById\('app-sidebar'\);[\s\S]*?if \(backdrop\) backdrop\.addEventListener\('click', function \(\) \{ setSidebar\(false\); \}\);\n/,
      ""
    );
}

function rewriteImages(code, attrs) {
  const mapping = (attrs.match(/data-stitch-original-script="([^"]+)"/) || [])[1] || "";
  let next = code;
  for (const pair of mapping.split("|||").filter(Boolean)) {
    const [hash, rel] = pair.split("===");
    if (!hash || !rel) continue;
    const file = rel.split("/").pop();
    const dataUri = new RegExp(`data:image\\/[a-zA-Z0-9.+-]+;base64,[^'"]*${hash}[^'"]*`, "g");
    // Hash is a Stitch id, not present in the data URI. Replace by order instead.
    void dataUri;
    next = next.replaceAll(rel, `/images/${file}`);
  }

  const imageValues = [...next.matchAll(/type: 'image', value: '(data:image\/[^']+)'/g)];
  const files = mapping
    .split("|||")
    .map((pair) => pair.split("===")[1])
    .filter(Boolean)
    .map((rel) => `/images/${rel.split("/").pop()}`);
  imageValues.forEach((match, index) => {
    if (files[index]) next = next.replace(match[1], files[index]);
  });
  return next;
}

fs.mkdirSync(OUT, { recursive: true });

for (const [source, dest] of FILES) {
  const html = fs.readFileSync(path.join(ROOT, "reference-ui/screens", source), "utf8");
  const extracted = extractScript(html);
  let code = stripSidebar(extracted.code);
  for (const [pattern, route] of HREF_REPLACEMENTS) {
    code = code.replace(pattern, route);
  }
  code = rewriteImages(code, extracted.attrs);
  fs.writeFileSync(path.join(OUT, dest), `${code.trim()}\n`);
  console.log(`wrote ${dest} (${code.length} chars)`);
}
