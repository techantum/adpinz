const fs = require("fs");
const path = require("path");
const dir = "C:/Users/Sudheer Uppuluri/.cursor/projects/d-Projects-Adpinz/agent-tools";
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".txt"));
for (const f of files) {
  const p = path.join(dir, f);
  const stat = fs.statSync(p);
  if (stat.size < 10000) continue;
  const raw = fs.readFileSync(p, "utf8");
  if (!raw.includes("<title>") && !raw.includes("\\u003ctitle\\u003e") && !raw.includes('"html"')) continue;
  let title = "";
  let complete = false;
  try {
    const j = JSON.parse(raw);
    title = ((j.html || "").match(/<title>([^<]+)/) || [])[1] || "";
    complete = Boolean(j.html && j.html.includes("</html>"));
    console.log(JSON.stringify({ file: f, size: stat.size, complete, title, html: (j.html || "").length }));
  } catch {
    const m = raw.match(/\\u003ctitle\\u003e([^\\]+)/) || raw.match(/<title>([^<]+)/);
    title = m ? m[1] : "";
    console.log(JSON.stringify({ file: f, size: stat.size, complete: false, truncated: true, title }));
  }
}
