export type PortalKind = "public" | "customer" | "provider" | "admin";

export const usePortalPaths = process.env.NEXT_PUBLIC_PORTAL_MODE === "paths";
export const useAdminPaths = usePortalPaths || process.env.NEXT_PUBLIC_PORTAL_MODE === "admin-path";

const CUSTOMER_PATHS: Record<string, string> = {
  "/": "/dashboard",
  "/dashboard": "/campaigns",
  "/campaigns": "/campaigns",
  "/bookings": "/campaigns",
  "/enquiries": "/campaigns",
  "/payments": "/campaigns",
  "/invoices": "/campaigns",
  "/profile": "/account",
  "/account": "/account",
  "/cart": "/cart",
};

const ADMIN_PATHS: Record<string, string> = {
  "/": "/dashboard",
  "/dashboard": "/admin/dashboard",
  "/providers": "/admin/providers",
  "/inventory": "/admin/inventory",
  "/bookings": "/admin/bookings",
  "/users": "/admin/roles",
  "/roles": "/admin/roles",
  "/categories": "/admin/catalog",
  "/catalog": "/admin/catalog",
  "/content": "/admin/cms",
  "/cms": "/admin/cms",
  "/settings": "/admin/settings",
};

const PROVIDER_ALIASES: Record<string, string> = {
  listings: "hoardings",
  "listings/add": "hoardings/new",
  inventory: "hoardings",
  availability: "calendar",
  enquiries: "enquiries-quotations",
  quotations: "enquiries-quotations",
  team: "partners",
  invoices: "payments",
};

const SHARED_PREFIXES = [
  "/login",
  "/onboarding",
  "/select-role",
  "/select-workspace",
  "/invite",
  "/account/status",
  "/access-denied",
  "/api",
];

export function hostnameOf(hostHeader: string | null | undefined) {
  return (hostHeader || "localhost").split(":")[0].toLowerCase();
}

export function portOf(hostHeader: string | null | undefined) {
  const parts = (hostHeader || "").split(":");
  return parts[1] || "";
}

export function detectPortal(hostHeader: string | null | undefined): PortalKind {
  const hostname = hostnameOf(hostHeader);
  if (hostname.startsWith("admin.")) return "admin";
  if (hostname.startsWith("provider.")) return "provider";
  if (hostname.startsWith("app.")) return "customer";
  return "public";
}

export function rootHostname(hostHeader: string | null | undefined) {
  const hostname = hostnameOf(hostHeader);
  if (hostname === "localhost" || hostname.endsWith(".localhost")) return "localhost";
  return hostname.replace(/^(www|app|provider|admin)\./, "");
}

export function portalHostname(portal: PortalKind, hostHeader: string | null | undefined) {
  const root = rootHostname(hostHeader);
  if (portal === "public") return root;
  return `${portal === "customer" ? "app" : portal}.${root}`;
}

export function portalOrigin(portal: PortalKind, hostHeader: string | null | undefined, proto = "http") {
  const port = portOf(hostHeader);
  const hostname = portalHostname(portal, hostHeader);
  const defaultPort = proto === "https" ? "443" : "80";
  const portSuffix = port && port !== defaultPort ? `:${port}` : "";
  return `${proto}://${hostname}${portSuffix}`;
}

// Keep sign-in and workspace links usable before the portal DNS records go live.
export function portalBase(portal: PortalKind, host: string | null | undefined, proto: string) {
  if (portal === "admin" && useAdminPaths) return `${portalOrigin("public", host, proto)}/admin`;
  if (!usePortalPaths) return portalOrigin(portal, host, proto);
  const prefix = portal === "provider" ? "/workspace" : "";
  return portalOrigin("public", host, proto) + prefix;
}

export function isSharedPath(pathname: string) {
  return SHARED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function customerInternalPath(pathname: string) {
  if (CUSTOMER_PATHS[pathname]) return CUSTOMER_PATHS[pathname];
  if (pathname.startsWith("/account")) return pathname;
  return null;
}

export function adminInternalPath(pathname: string) {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return pathname;
  if (ADMIN_PATHS[pathname]) return ADMIN_PATHS[pathname];
  return null;
}

export function adminPublicPath(pathname: string) {
  if (pathname === "/admin" || pathname === "/admin/") return "/dashboard";
  if (pathname.startsWith("/admin/")) {
    const rest = pathname.slice("/admin".length);
    if (rest === "/roles") return "/users";
    if (rest === "/catalog") return "/categories";
    if (rest === "/cms") return "/content";
    return rest;
  }
  return pathname;
}

export function providerInternalPath(rest: string) {
  const clean = rest.replace(/^\/+/, "").replace(/\/+$/, "") || "dashboard";
  const aliased = PROVIDER_ALIASES[clean] || clean;
  if (/^(hoardings|customers|bookings|partners)\/(?!new$)[^/]+$/.test(aliased)) {
    return `/provider/${aliased}/edit`;
  }
  return `/provider/${aliased}`;
}

export function providerPublicPath(slug: string, internalPath: string) {
  const rest = internalPath.replace(/^\/provider\/?/, "") || "dashboard";
  return `/${slug}/${rest}`;
}

export function isReservedProviderSegment(segment: string) {
  return [
    "login",
    "onboarding",
    "select-role",
    "select-workspace",
    "invite",
    "account",
    "access-denied",
    "api",
    "provider",
    "admin",
    "_next",
  ].includes(segment);
}
