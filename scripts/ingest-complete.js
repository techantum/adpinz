const fs = require("fs");
const path = require("path");

const downloads = [
  ["provider-dashboard", "26f88a6b-56c6-4425-999b-f7dabd203854.txt"],
  ["hoardings-list", "3e9d3228-bdfe-4f16-a171-13b5ee71d859.txt"],
  ["hoarding-new", "d280b315-dcf1-4bf6-95f6-46c1245aed10.txt"],
  ["hoarding-edit", "09d82821-6165-4fba-a216-50fea1f6280a.txt"],
  ["calendar", "b87b99ea-36c6-4489-a62c-58b7b7566dab.txt"],
  ["partners", "7707f1b3-2967-4c86-a042-2635a3167249.txt"],
  ["partner-new", "d7334dd9-1727-4178-98af-9ba6a8b1e5b7.txt"],
  ["partner-edit", "c2104294-c77e-414c-a7d8-4b9ba4176540.txt"],
  ["bookings", "9f587131-a601-47a0-88dc-231a15c07348.txt"],
  ["booking-new", "e3c075c0-641e-4bd0-a27e-ff4cfce82130.txt"],
  ["booking-edit", "f23d803d-bdc2-4395-9412-c83a645d3492.txt"],
  ["enquiries", "869dbcf6-1e88-4450-895a-8adf0c6bcef4.txt"],
  ["quotation-new", "0f7e8433-ab4f-472d-8eea-07d3e6a424e1.txt"],
  ["customers", "f9a61908-8f73-4435-935a-142a0862e65e.txt"],
  ["customer-new", "88d776ec-38c3-48c4-b71b-08ba73302303.txt"],
  ["customer-edit", "ca884cf7-9c11-4bfc-b7fb-b8d47618b5c3.txt"],
  ["campaigns-proof", "8ee74183-f334-4d96-a93e-846dfa40634d.txt"],
  ["site-proof", "72918af6-b2ef-4939-b8f7-4660bef79214.txt"],
  ["payments", "e587d08f-8c53-464f-a351-329ff4955196.txt"],
  ["payment-new", "30c23e4a-1c6b-4d5e-97e1-152f62b17a42.txt"],
  ["reports", "91a1715d-3ce8-495e-ace4-062f8a13e5e5.txt"],
  ["integrations", "47310fc7-b41e-46ea-925e-8f2d0a6050f4.txt"],
  ["business-profile", "c50a41c5-95cb-49bf-8af7-1d7d667619c3.txt"],
  ["master-data", "a6123525-a104-4a0e-beee-419ca5925804.txt"],
  ["master-new", "0fb472ed-4353-4ad1-8676-732c59b42ef2.txt"],
  ["master-edit", "39907fb3-d87c-4656-8e95-010ec9165141.txt"],
  ["settings", "43a17035-b84c-4135-8828-12392369f0fe.txt"],
  ["login", "0d176b6c-05e8-4a79-b595-6aaa3cfb307e.txt"],
  ["select-role", "c713fbf1-39c9-4992-a5e3-98863e2f7db3.txt"],
  ["login-mobile", "54a6ffb5-dd1e-418c-ad30-4c7f7eaf3b47.txt"],
  ["select-role-mobile", "15a72d6d-bb6c-4894-a8a9-900983ce0056.txt"],
  ["cart", "47d4c801-790f-4c36-b676-4fbc02c8a003.txt"],
  ["advertiser-campaigns", "72f2098c-05ea-4d53-982d-935c1709228b.txt"],
  ["admin-dashboard", "c5d98162-c367-4e82-a0e3-ffbda9cd8003.txt"],
  ["admin-providers", "f35d1332-6395-49a0-8e18-6c22ce40f91f.txt"],
  ["admin-inventory", "d075825c-9560-4db0-a8e0-1128720d4475.txt"],
  ["admin-bookings", "687a15df-9e88-4f9e-8b64-73149271472b.txt"],
  ["admin-settings", "b107af24-2a89-451f-89f8-55464b52b182.txt"],
  ["admin-roles", "86c7f89e-bc7a-4273-bce5-a31516e82a53.txt"],
  ["admin-catalog", "c2c3def7-73ea-4544-9d0d-16318a3d87fc.txt"],
  ["admin-cms", "53246634-f0bc-49ec-bd7f-b930ae76880d.txt"],
];

const srcDir = "C:/Users/Sudheer Uppuluri/.cursor/projects/d-Projects-Adpinz/agent-tools";
const htmlDir = "d:/Projects/Adpinz/reference-ui/screens";
const imagesDir = "d:/Projects/Adpinz/public/images";
fs.mkdirSync(htmlDir, { recursive: true });
fs.mkdirSync(imagesDir, { recursive: true });

function saveImages(html) {
  const imgTags = [...html.matchAll(/<(?:img|source)\b[^>]*>/gi)];
  let saved = 0;
  for (const match of imgTags) {
    const tag = match[0];
    const src = (tag.match(/\ssrc=["']([^"']+)["']/) || [])[1];
    const original = (tag.match(/data-stitch-original-src=["']([^"']+)["']/) || [])[1];
    if (!src || !src.startsWith("data:image")) continue;
    const fileName = original
      ? path.basename(original.split("===").pop())
      : `img_${saved}.jpg`;
    const dest = path.join(imagesDir, fileName);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) continue;
    const comma = src.indexOf(",");
    if (comma < 0) continue;
    try {
      const buf = Buffer.from(src.slice(comma + 1), "base64");
      if (buf.length < 100) continue;
      fs.writeFileSync(dest, buf);
      saved += 1;
    } catch {
      // skip incomplete image
    }
  }

  const styleUrls = [...html.matchAll(/url\((['"]?)(data:image\/[^'")]+)\1\)/g)];
  for (const match of styleUrls) {
    const src = match[2];
    const comma = src.indexOf(",");
    if (comma < 0) continue;
    const buf = Buffer.from(src.slice(comma + 1), "base64");
    const hash = require("crypto").createHash("md5").update(buf).digest("hex").slice(0, 12);
    const dest = path.join(imagesDir, `bg_${hash}.jpg`);
    if (!fs.existsSync(dest)) fs.writeFileSync(dest, buf);
  }
  return saved;
}

for (const [name, file] of downloads) {
  const json = JSON.parse(fs.readFileSync(path.join(srcDir, file), "utf8"));
  const html = json.html;
  fs.writeFileSync(path.join(htmlDir, `${name}.html`), html);
  const saved = saveImages(html);
  const stripped = html.replace(/data:image\/[a-zA-Z+]+;base64,[A-Za-z0-9+/=]+/g, "DATAURI");
  fs.writeFileSync(path.join(htmlDir, `${name}.stripped.html`), stripped);
  console.log(name, "html", html.length, "stripped", stripped.length, "saved", saved);
}

console.log("images", fs.readdirSync(imagesDir).length);
