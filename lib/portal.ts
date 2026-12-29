export type PortalKind = "public" | "customer" | "provider" | "admin" | "partner";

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
  "/partners": "/admin/providers",
  "/agents": "/admin/agents",
  "/inventory": "/admin/inventory",
  "/listings": "/admin/inventory",
  "/orders": "/admin/orders",
  "/invoices": "/admin/invoices",
  "/payments": "/admin/payments",
  "/commission": "/admin/commission",
  "/bookings": "/admin/bookings",
  "/reports": "/admin/bookings",
  "/users": "/admin/roles",
  "/roles": "/admin/roles",
  "/categories": "/admin/catalog",
  "/catalog": "/admin/catalog",
  "/master-data": "/admin/catalog/genres",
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
  profile: "profile",
};

export const RESERVED_SUBDOMAINS = new Set([
  "www",
  "app",
  "admin",
  "api",
  "provider",
  "partner",
  "support",
  "help",
  "mail",
  "static",
  "assets",
]);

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

const PARTNER_PUBLIC_PREFIXES = ["/", "/listings", "/services", "/search", "/contact", "/cart"];

export function hostnameOf(hostHeader: string | null | undefined) {
  return (hostHeader || "localhost").split(":")[0].toLowerCase();
}

export function portOf(hostHeader: string | null | undefined) {
  const parts = (hostHeader || "").split(":");
  return parts[1] || "";
}

export function subdomainOf(hostHeader: string | null | undefined) {
  const hostname = hostnameOf(hostHeader);
  if (hostname === "localhost" || hostname === "127.0.0.1") return null;
  if (hostname.endsWith(".localhost")) return hostname.slice(0, -".localhost".length) || null;
  if (hostname === "adpinz.com") return null;
  if (hostname.endsWith(".adpinz.com")) return hostname.slice(0, -".adpinz.com".length) || null;
  const parts = hostname.split(".");
  if (parts.length >= 3) return parts[0] || null;
  return null;
}

export function partnerSlugFromHost(_hostHeader?: string | null) {
  return null;
}

export function detectPortal(hostHeader: string | null | undefined): PortalKind {
  const subdomain = subdomainOf(hostHeader);
  if (!subdomain || subdomain === "www") return "public";
  if (subdomain === "admin") return "admin";
  if (subdomain === "provider") return "provider";
  if (subdomain === "partner") return "partner";
  if (subdomain === "app") return "customer";
  return "public";
}

export function workspaceSlugFromPath(pathname: string) {
  const slug = pathname.split("/").filter(Boolean)[0] || "";
  if (!slug || isReservedProviderSegment(slug)) return null;
  return /^[a-z0-9-]+$/.test(slug) ? slug : null;
}

export function workspaceSlugFromRequest(request: { headers: { get(name: string): string | null } }) {
  const headerSlug = request.headers.get("x-adpinz-provider-slug");
  if (headerSlug && /^[a-z0-9-]+$/.test(headerSlug) && !isReservedProviderSegment(headerSlug)) return headerSlug;
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(/(?:^|; )adpinz-workspace-slug=([^;]+)/);
  if (match) {
    const slug = decodeURIComponent(match[1]);
    if (/^[a-z0-9-]+$/.test(slug) && !isReservedProviderSegment(slug)) return slug;
  }
  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const url = new URL(referer);
      if (detectPortal(url.host) === "partner") return workspaceSlugFromPath(url.pathname);
    } catch {
      return null;
    }
  }
  return null;
}

export function rootHostname(hostHeader: string | null | undefined) {
  const hostname = hostnameOf(hostHeader);
  if (hostname === "localhost" || hostname.endsWith(".localhost") || hostname === "127.0.0.1") return "localhost";
  if (hostname === "adpinz.com" || hostname.endsWith(".adpinz.com")) return "adpinz.com";
  const parts = hostname.split(".");
  if (parts.length >= 3) return parts.slice(1).join(".");
  return hostname;
}

export function portalHostname(portal: PortalKind, hostHeader: string | null | undefined) {
  const root = rootHostname(hostHeader);
  if (portal === "public") return root;
  if (portal === "partner") {
    if (root === "localhost") return "partner.localhost";
    return `partner.${root}`;
  }
  if (root === "localhost") return `${portal === "customer" ? "app" : portal}.localhost`;
  return `${portal === "customer" ? "app" : portal}.${root}`;
}

export function originForHost(hostname: string, hostHeader: string | null | undefined, proto = "http") {
  const port = portOf(hostHeader);
  const defaultPort = proto === "https" ? "443" : "80";
  const portSuffix = port && port !== defaultPort ? `:${port}` : "";
  return `${proto}://${hostname}${portSuffix}`;
}

export function portalOrigin(portal: PortalKind, hostHeader: string | null | undefined, proto = "http") {
  return originForHost(portalHostname(portal, hostHeader), hostHeader, proto);
}

export function partnerOrigin(slug: string, hostHeader: string | null | undefined, proto = "http") {
  return `${portalOrigin("partner", hostHeader, proto)}/${slug}`;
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

export function isPartnerPublicPath(pathname: string) {
  if (pathname === "/") return true;
  return PARTNER_PUBLIC_PREFIXES.some((prefix) => prefix !== "/" && (pathname === prefix || pathname.startsWith(`${prefix}/`)));
}

export function customerInternalPath(pathname: string) {
  if (CUSTOMER_PATHS[pathname]) return CUSTOMER_PATHS[pathname];
  if (pathname.startsWith("/account")) return pathname;
  return null;
}

export function adminInternalPath(pathname: string) {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return pathname;
  if (ADMIN_PATHS[pathname]) return ADMIN_PATHS[pathname];
  if (pathname.startsWith("/providers/")) return `/admin${pathname}`;
  if (pathname.startsWith("/partners/")) return `/admin/providers${pathname.slice("/partners".length)}`;
  if (pathname.startsWith("/agents/")) return `/admin${pathname}`;
  if (pathname.startsWith("/categories/")) return `/admin/catalog${pathname.slice("/categories".length)}`;
  if (pathname.startsWith("/catalog/")) return `/admin${pathname}`;
  if (pathname === "/categories/genres" || pathname.startsWith("/categories/genres")) return "/admin/catalog/genres";
  return null;
}

export function adminPublicPath(pathname: string) {
  if (pathname === "/admin" || pathname === "/admin/") return "/dashboard";
  if (pathname.startsWith("/admin/")) {
    const rest = pathname.slice("/admin".length);
    if (rest === "/roles") return "/users";
    if (rest === "/inventory") return "/listings";
    if (rest === "/catalog/genres") return "/master-data";
    if (rest === "/catalog" || rest.startsWith("/catalog/")) return rest.replace("/catalog", "/categories");
    if (rest === "/cms") return "/content";
    if (rest === "/bookings") return "/reports";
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
  if (/^agents\/(?!new$)[^/]+$/.test(aliased)) {
    return `/provider/${aliased}`;
  }
  if (aliased.startsWith("listings/")) {
    return `/provider/hoardings/${aliased.slice("listings/".length)}`;
  }
  return `/provider/${aliased}`;
}

export function providerPublicPath(slug: string, internalPath: string) {
  const rest = internalPath.replace(/^\/provider\/?/, "") || "dashboard";
  return `/${slug}/${rest}`;
}

export function partnerPublicPath(internalPath: string) {
  return internalPath.replace(/^\/provider\/?/, "/") || "/dashboard";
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
    "listings",
    "dashboard",
    "agents",
    "cart",
    "services",
    "logout",
    "register",
    "signup",
    "settings",
    "assets",
    "static",
    "support",
    "help",
    "search",
    "contact",
    "partner-site",
  ].includes(segment);
}

export function isPartnerStaffOnlyPath(pathname: string) {
  const path = pathname.replace(/^\/provider/, "") || pathname;
  return [
    "/hoardings",
    "/listings/add",
    "/agents",
    "/partners",
    "/customers",
    "/enquiries-quotations",
    "/payments",
    "/reports",
    "/integrations",
    "/business-profile",
    "/master-data",
    "/settings",
    "/campaigns/proof",
  ].some((prefix) => path === prefix || path.startsWith(`${prefix}/`) || pathname.includes(prefix));
}
