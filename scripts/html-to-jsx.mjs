import fs from "node:fs";
import path from "node:path";
import { parseDocument } from "htmlparser2";

const ROOT = "d:/Projects/Adpinz";
const SCREENS_DIR = path.join(ROOT, "reference-ui/screens");
const OUT_DIR = path.join(ROOT, "components/screens");
const IMAGES_DIR = path.join(ROOT, "public/images");

const VOID = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const ATTR_MAP = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autocomplete: "autoComplete",
  autofocus: "autoFocus",
  colspan: "colSpan",
  rowspan: "rowSpan",
  cellpadding: "cellPadding",
  cellspacing: "cellSpacing",
  enctype: "encType",
  novalidate: "noValidate",
  crossorigin: "crossOrigin",
  datetime: "dateTime",
  usemap: "useMap",
  formaction: "formAction",
  formenctype: "formEncType",
  formmethod: "formMethod",
  formnovalidate: "formNoValidate",
  formtarget: "formTarget",
  acceptcharset: "acceptCharset",
  hreflang: "hrefLang",
  inputmode: "inputMode",
  srcset: "srcSet",
  autoplay: "autoPlay",
  playsinline: "playsInline",
  contenteditable: "contentEditable",
  spellcheck: "spellCheck",
  accesskey: "accessKey",
  autocapitalize: "autoCapitalize",
  enterkeyhint: "enterKeyHint",
  "stroke-width": "strokeWidth",
  "stroke-linecap": "strokeLinecap",
  "stroke-linejoin": "strokeLinejoin",
  "stroke-dasharray": "strokeDasharray",
  "stroke-dashoffset": "strokeDashoffset",
  "stroke-miterlimit": "strokeMiterlimit",
  "fill-rule": "fillRule",
  "clip-rule": "clipRule",
  "clip-path": "clipPath",
  "fill-opacity": "fillOpacity",
  "stroke-opacity": "strokeOpacity",
  "stop-color": "stopColor",
  "stop-opacity": "stopOpacity",
  "font-size": "fontSize",
  "font-family": "fontFamily",
  "font-weight": "fontWeight",
  "text-anchor": "textAnchor",
  "dominant-baseline": "dominantBaseline",
  "alignment-baseline": "alignmentBaseline",
  "xmlns:xlink": "xmlnsXlink",
  "xlink:href": "xlinkHref",
  "xml:space": "xmlSpace",
};

const NUMERIC_ATTRS = new Set([
  "rows",
  "cols",
  "size",
  "span",
  "start",
  "maxLength",
  "minLength",
  "maxlength",
  "minlength",
  "tabIndex",
  "tabindex",
  "colSpan",
  "colspan",
  "rowSpan",
  "rowspan",
  "min",
  "max",
  "step",
  "width",
  "height",
]);

const BOOL_ATTRS = new Set([
  "disabled",
  "checked",
  "selected",
  "required",
  "multiple",
  "hidden",
  "readOnly",
  "readonly",
  "autoFocus",
  "autofocus",
  "defaultChecked",
  "muted",
  "loop",
  "controls",
  "playsInline",
  "autoPlay",
  "open",
  "reversed",
  "async",
  "defer",
  "noValidate",
  "novalidate",
  "formNoValidate",
  "formnovalidate",
]);

const HREF_MAP = [
  [/^AdpinzHome\.html$/i, "/"],
  [/^ServicesList\.html$/i, "/services"],
  [/^CampaignCart\.html$/i, "/cart"],
  [/^AdvertiserDashboard\.html$/i, "/campaigns"],
  [/^Login\.html$/i, "/login"],
  [/^AuthRoleSelect\.html$/i, "/select-role"],
  [/^RoleSelect\.html$/i, "/select-role"],
  [/^Dashboard\.html$/i, "/provider/dashboard"],
  [/^HoardingsList\.html$/i, "/provider/hoardings"],
  [/^AddHoardingListing\.html$/i, "/provider/hoardings/new"],
  [/^EditHoardingListing\.html$/i, "/provider/hoardings/1/edit"],
  [/^AvailabilityCalendar\.html$/i, "/provider/calendar"],
  [/^PartnersAccess\.html$/i, "/provider/partners"],
  [/^AddPartner\.html$/i, "/provider/partners/new"],
  [/^EditPartner\.html$/i, "/provider/partners/1/edit"],
  [/^Bookings\.html$/i, "/provider/bookings"],
  [/^RecordManualBooking\.html$/i, "/provider/bookings/new"],
  [/^AddBooking\.html$/i, "/provider/bookings/new"],
  [/^CreateBooking\.html$/i, "/provider/bookings/new"],
  [/^EditBooking\.html$/i, "/provider/bookings/1/edit"],
  [/^EnquiriesQuotations\.html$/i, "/provider/enquiries-quotations"],
  [/^CreateQuotation\.html$/i, "/provider/enquiries-quotations/new"],
  [/^Customers\.html$/i, "/provider/customers"],
  [/^AddCustomer\.html$/i, "/provider/customers/new"],
  [/^EditCustomer\.html$/i, "/provider/customers/1/edit"],
  [/^CampaignsProof\.html$/i, "/provider/campaigns"],
  [/^UploadSiteProof\.html$/i, "/provider/campaigns/proof"],
  [/^PaymentsInvoices\.html$/i, "/provider/payments"],
  [/^RecordPayment\.html$/i, "/provider/payments/new"],
  [/^ReportsAnalytics\.html$/i, "/provider/reports"],
  [/^Integrations\.html$/i, "/provider/integrations"],
  [/^BusinessProfile\.html$/i, "/provider/business-profile"],
  [/^MasterData\.html$/i, "/provider/master-data"],
  [/^AddMasterDropdown\.html$/i, "/provider/master-data/new"],
  [/^EditMasterDropdown\.html$/i, "/provider/master-data/1/edit"],
  [/^Settings\.html$/i, "/provider/settings"],
  [/^AdminDashboard\.html$/i, "/admin/dashboard"],
  [/^SuperAdminDashboard\.html$/i, "/admin/dashboard"],
  [/^AdminProviders\.html$/i, "/admin/providers"],
  [/^ServiceProvidersKYC\.html$/i, "/admin/providers"],
  [/^AdminInventory\.html$/i, "/admin/inventory"],
  [/^InventoryModeration\.html$/i, "/admin/inventory"],
  [/^AdminBookings\.html$/i, "/admin/bookings"],
  [/^PlatformBookings\.html$/i, "/admin/bookings"],
  [/^AdminRoles\.html$/i, "/admin/roles"],
  [/^RolesFeatureAccess\.html$/i, "/admin/roles"],
  [/^AdminCatalog\.html$/i, "/admin/catalog"],
  [/^GenresCategories\.html$/i, "/admin/catalog"],
  [/^AdminCMS\.html$/i, "/admin/cms"],
  [/^WebsiteCMS\.html$/i, "/admin/cms"],
  [/^AdminSettings\.html$/i, "/admin/settings"],
  [/^PlatformSettings\.html$/i, "/admin/settings"],
];

const DETAIL_SLUGS = {
  "necklace-road-led": "necklace-road-led",
  "hitech-led": "hitech-led",
  "inorbit-mall": "inorbit-mall",
  "shamshabad-airport": "igi-t3",
};

const SCREEN_FILES = [
  ["provider-dashboard", "provider-dashboard.stripped.html", "ProviderDashboardScreen"],
  ["hoardings-list", "hoardings-list.stripped.html", "HoardingsListScreen"],
  ["hoarding-new", "hoarding-new.stripped.html", "HoardingNewScreen"],
  ["hoarding-edit", "hoarding-edit.stripped.html", "HoardingEditScreen"],
  ["calendar", "calendar.stripped.html", "CalendarScreen"],
  ["partners", "partners.stripped.html", "PartnersScreen"],
  ["partner-new", "partner-new.stripped.html", "PartnerNewScreen"],
  ["partner-edit", "partner-edit.stripped.html", "PartnerEditScreen"],
  ["bookings", "bookings.stripped.html", "BookingsScreen"],
  ["booking-new", "booking-new.stripped.html", "BookingNewScreen"],
  ["booking-edit", "booking-edit.stripped.html", "BookingEditScreen"],
  ["enquiries", "enquiries.stripped.html", "EnquiriesScreen"],
  ["quotation-new", "quotation-new.stripped.html", "QuotationNewScreen"],
  ["customers", "customers.stripped.html", "CustomersScreen"],
  ["customer-new", "customer-new.stripped.html", "CustomerNewScreen"],
  ["customer-edit", "customer-edit.stripped.html", "CustomerEditScreen"],
  ["campaigns-proof", "campaigns-proof.stripped.html", "CampaignsProofScreen"],
  ["site-proof", "site-proof.stripped.html", "SiteProofScreen"],
  ["payments", "payments.stripped.html", "PaymentsScreen"],
  ["payment-new", "payment-new.stripped.html", "PaymentNewScreen"],
  ["reports", "reports.stripped.html", "ReportsScreen"],
  ["integrations", "integrations.stripped.html", "IntegrationsScreen"],
  ["business-profile", "business-profile.stripped.html", "BusinessProfileScreen"],
  ["master-data", "master-data.stripped.html", "MasterDataScreen"],
  ["master-new", "master-new.stripped.html", "MasterNewScreen"],
  ["master-edit", "master-edit.stripped.html", "MasterEditScreen"],
  ["settings", "settings.stripped.html", "SettingsScreen"],
  ["login", "login.stripped.html", "LoginScreen"],
  ["select-role", "select-role.stripped.html", "SelectRoleScreen"],
  ["cart", "cart.stripped.html", "CartScreen"],
  ["advertiser-campaigns", "advertiser-campaigns.stripped.html", "AdvertiserCampaignsScreen"],
  ["admin-dashboard", "admin-dashboard.stripped.html", "AdminDashboardScreen"],
  ["admin-providers", "admin-providers.stripped.html", "AdminProvidersScreen"],
  ["admin-inventory", "admin-inventory.stripped.html", "AdminInventoryScreen"],
  ["admin-bookings", "admin-bookings.stripped.html", "AdminBookingsScreen"],
  ["admin-settings", "admin-settings.stripped.html", "AdminSettingsScreen"],
  ["admin-roles", "admin-roles.stripped.html", "AdminRolesScreen"],
  ["admin-catalog", "admin-catalog.stripped.html", "AdminCatalogScreen"],
  ["admin-cms", "admin-cms.stripped.html", "AdminCmsScreen"],
  ["home", "home.stripped.html", "HomeScreen"],
  ["services", "services.stripped.html", "ServicesScreen"],
  ["service-detail", "service-detail.stripped.html", "ServiceDetailScreen"],
];

function rewriteHref(href) {
  if (!href) return href;
  if (
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#")
  ) {
    return href;
  }
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = withoutHash.indexOf("?");
  const file = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex + 1) : "";
  const fileName = file.split("/").pop() || file;

  if (/^ServiceDetail\.html$/i.test(fileName)) {
    const item = new URLSearchParams(query).get("item");
    const slug = (item && (DETAIL_SLUGS[item] || item)) || "necklace-road-led";
    return `/services/${slug}${hash}`;
  }

  for (const [pattern, route] of HREF_MAP) {
    if (pattern.test(fileName)) {
      return `${route}${query ? `?${query}` : ""}${hash}`;
    }
  }
  return href;
}

function imageSrc(attribs) {
  const original = attribs["data-stitch-original-src"] || "";
  if (original.includes("images/")) {
    const fileName = original.split("images/").pop();
    return `/images/${fileName}`;
  }
  const src = attribs.src || "";
  if (src.startsWith("https://") || src.startsWith("/")) return src;
  if (src === "DATAURI") return "/images/service_led_dooh.jpg";
  return src || "/images/service_led_dooh.jpg";
}

function camelAttr(name) {
  if (ATTR_MAP[name]) return ATTR_MAP[name];
  if (name.startsWith("data-") || name.startsWith("aria-")) return name;
  if (name.includes("-")) {
    return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  }
  return name;
}

function styleToObject(style) {
  const obj = {};
  for (const part of style.split(";")) {
    const idx = part.indexOf(":");
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (!key) continue;
    const camel = key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    obj[camel] = value;
  }
  return obj;
}

function jsString(value) {
  return JSON.stringify(value);
}

function renderAttrs(tag, attribs) {
  const parts = [];
  const entries = Object.entries(attribs || {});
  for (const [rawName, rawValue] of entries) {
    if (rawName === "xmlns" && tag !== "svg") continue;
    if (/^on/i.test(rawName)) continue;
    let name = camelAttr(rawName);
    let value = rawValue;

    if (rawName === "href" || rawName === "action") {
      value = rewriteHref(value);
    }
    if (tag === "img" && rawName === "src") {
      value = imageSrc(attribs);
    }
    if (rawName === "src" && tag !== "img") {
      if (value === "DATAURI") value = imageSrc(attribs);
    }
    if ((tag === "input" || tag === "textarea" || tag === "select") && rawName === "value") {
      const inputType = String(attribs.type || "text").toLowerCase();
      const keepValue = tag === "input" && ["radio", "checkbox", "button", "submit", "reset", "file", "image", "hidden"].includes(inputType);
      if (!keepValue) name = "defaultValue";
    }
    if (rawName === "checked") {
      name = "defaultChecked";
      parts.push("defaultChecked");
      continue;
    }
    if (rawName === "selected") {
      continue;
    }
    if (rawName === "style") {
      parts.push(`style={${JSON.stringify(styleToObject(value))}}`);
      continue;
    }
    if (BOOL_ATTRS.has(rawName) || BOOL_ATTRS.has(name)) {
      if (value === "" || value === rawName || value === "true" || value === true) {
        parts.push(name);
      }
      continue;
    }
    if (value === undefined || value === null) continue;
    if (
      (NUMERIC_ATTRS.has(rawName) || NUMERIC_ATTRS.has(name)) &&
      /^-?\d+(\.\d+)?$/.test(String(value))
    ) {
      parts.push(`${name}={${Number(value)}}`);
      continue;
    }
    parts.push(`${name}={${jsString(String(value))}}`);
  }
  return parts.length ? " " + parts.join(" ") : "";
}

function escapeText(text) {
  return text.replace(/[\\{}<>]/g, (ch) => {
    if (ch === "\\") return "\\\\";
    if (ch === "{") return "{'{'}";
    if (ch === "}") return "{'}'}";
    if (ch === "<") return "{'<'}";
    return "{'>'}";
  });
}

function renderNode(node, indent) {
  const pad = "  ".repeat(indent);
  if (node.type === "text") {
    const text = node.data ?? "";
    if (!text) return "";
    if (/^\s+$/.test(text)) return text.includes("\n") ? "\n" : " ";
    return `${pad}${escapeText(text)}`;
  }
  if (node.type === "comment") return "";
  if (node.type === "directive" || node.name === "!doctype") return "";
  if (node.type !== "tag" && node.type !== "script" && node.type !== "style") return "";
  if (node.name === "script" || node.name === "style") return "";

  const tag = node.name;
  const attribs = { ...(node.attribs || {}) };
  if (tag === "img") {
    attribs.src = imageSrc(attribs);
  }
  if (tag === "textarea") {
    const text = (node.children || [])
      .map((child) => (child.type === "text" ? child.data || "" : ""))
      .join("");
    if (text && attribs.value == null) attribs.value = text;
    return `${pad}<textarea${renderAttrs(tag, attribs)} />`;
  }
  const attrStr = renderAttrs(tag, attribs);
  const children = node.children || [];
  const renderedChildren = children
    .map((child) => renderNode(child, indent + 1))
    .filter((chunk) => chunk !== "");

  if (VOID.has(tag) || renderedChildren.length === 0) {
    return `${pad}<${tag}${attrStr} />`;
  }
  return `${pad}<${tag}${attrStr}>\n${renderedChildren.join("\n")}\n${pad}</${tag}>`;
}

function extractBody(html) {
  const open = html.search(/<body[^>]*>/i);
  const close = html.toLowerCase().lastIndexOf("</body>");
  if (open < 0 || close < 0) throw new Error("No body found");
  const openTagEnd = html.indexOf(">", open);
  const openTag = html.slice(open, openTagEnd + 1);
  const classMatch = openTag.match(/class=["']([^"']+)["']/i);
  let inner = html.slice(openTagEnd + 1, close)
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<\/?title>/gi, (tag) => tag.replace("<", "&lt;").replace(">", "&gt;"))
    .replace(/<\/body>/gi, "&lt;/body&gt;")
    .replace(/<script>/gi, "&lt;script&gt;")
    .replace(/<\/script>/gi, "&lt;/script&gt;");
  const doc = parseDocument(`<div id="__body">${inner}</div>`, {
    lowerCaseAttributeNames: false,
    decodeEntities: true,
  });
  const wrapper = doc.children.find((n) => n.name === "div") || doc.children[0];
  return { attribs: { class: classMatch ? classMatch[1] : "" }, children: wrapper.children || [] };
}

function toComponent(exportName, html) {
  const body = extractBody(html);
  const className = body.attribs?.class || "";
  const children = (body.children || [])
    .map((child) => renderNode(child, 3))
    .filter(Boolean)
    .join("\n");
  return `/* eslint-disable */
export function ${exportName}() {
  return (
    <div className=${jsString(className)}>
${children}
    </div>
  );
}
`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const missingImages = new Set();
for (const file of fs.readdirSync(IMAGES_DIR)) {
  // keep
}

for (const [slug, file, exportName] of SCREEN_FILES) {
  const htmlPath = path.join(SCREENS_DIR, file);
  if (!fs.existsSync(htmlPath)) {
    console.warn("missing", file);
    continue;
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  const originals = [...html.matchAll(/images\/([A-Za-z0-9._-]+\.(?:jpg|jpeg|png|webp|svg))/g)].map(
    (m) => m[1]
  );
  for (const img of originals) {
    if (!fs.existsSync(path.join(IMAGES_DIR, img))) missingImages.add(img);
  }
  const code = toComponent(exportName, html);
  fs.writeFileSync(path.join(OUT_DIR, `${slug}.tsx`), code);
  console.log("generated", slug, code.length);
}

if (missingImages.size) {
  console.log("missing images", [...missingImages]);
}
