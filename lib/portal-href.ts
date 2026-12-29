import {
  adminInternalPath,
  customerInternalPath,
  detectPortal,
  partnerOrigin,
  providerInternalPath,
  providerPublicPath,
  portalOrigin,
  type PortalKind,
  useAdminPaths,
  usePortalPaths,
} from "@/lib/portal";

export function currentProviderSlug(pathname = typeof window === "undefined" ? "" : window.location.pathname) {
  if (typeof window === "undefined") return null;
  if (window.location.hostname.startsWith("partner.")) {
    return pathname.split("/").filter(Boolean)[0] || null;
  }
  if (!window.location.hostname.startsWith("provider.")) return null;
  return pathname.split("/").filter(Boolean)[0] || null;
}

export function toInternalProviderPath(pathname: string) {
  if (pathname === "/provider" || pathname.startsWith("/provider/")) return pathname;
  if (typeof window !== "undefined" && window.location.hostname.startsWith("partner.")) {
    const parts = pathname.split("/").filter(Boolean);
    return providerInternalPath(parts.slice(1).join("/") || "dashboard");
  }
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return "/provider/dashboard";
  return providerInternalPath(parts.slice(1).join("/") || "dashboard");
}

export function toInternalAdminPath(pathname: string) {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return pathname;
  if (pathname === "/") return "/admin/dashboard";
  return adminInternalPath(pathname) || pathname;
}

export function toInternalCustomerPath(pathname: string) {
  return customerInternalPath(pathname) || pathname;
}

export function toPublicHref(href: string) {
  if (typeof window === "undefined" || usePortalPaths) return href;
  if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#")) return href;
  const host = window.location.hostname;
  const portal = detectPortal(host);
  const [path, query = ""] = href.split("?");
  const suffix = query ? `?${query}` : "";

  const origin = (kind: PortalKind) => portalOrigin(kind, window.location.host, window.location.protocol.slice(0, -1));
  if (useAdminPaths && (path === "/admin" || path.startsWith("/admin/"))) {
    return portal === "public" ? href : `${origin("public")}${href}`;
  }
  if (portal !== "public" && portal !== "partner" && (path === "/" || path === "/contact" || path === "/services" || path.startsWith("/services/"))) {
    return `${origin("public")}${href}`;
  }

  if (portal === "admin") {
    if (path === "/admin" || path === "/admin/") return `/dashboard${suffix}`;
    if (path.startsWith("/admin/")) {
      const rest = path.slice("/admin".length);
      if (rest === "/roles" || rest.startsWith("/roles/")) return `${rest.replace("/roles", "/users")}${suffix}`;
      if (rest === "/catalog" || rest.startsWith("/catalog/")) return `${rest.replace("/catalog", "/categories")}${suffix}`;
      if (rest === "/cms" || rest.startsWith("/cms/")) return `${rest.replace("/cms", "/content")}${suffix}`;
      return `${rest}${suffix}`;
    }
    if (path === "/provider" || path.startsWith("/provider/")) {
      const rest = path === "/provider" ? "/dashboard" : path.replace(/^\/provider/, "") || "/dashboard";
      return `${origin("provider")}${rest}${suffix}`;
    }
  }

  if (portal === "partner" || portal === "provider") {
    const slug = currentProviderSlug();
    if (path === "/provider" || path.startsWith("/provider/")) {
      const rest = path === "/provider" ? "/dashboard" : path.replace(/^\/provider/, "") || "/dashboard";
      if (portal === "partner" && slug) return `/${slug}${rest}${suffix}`;
      if (slug) return `${providerPublicPath(slug, path)}${suffix}`;
    }
    if (portal === "partner" && slug && (path === "/dashboard" || path === "/login" || path === "/listings" || path.startsWith("/listings/") || path === "/calendar" || path === "/bookings" || path.startsWith("/bookings/") || path === "/my-partners" || path === "/notifications" || path === "/profile" || path === "/settings" || path === "/agents" || path.startsWith("/agents/") || path === "/hoardings" || path.startsWith("/hoardings/"))) {
      return `/${slug}${path}${suffix}`;
    }
    if (portal === "partner" && slug && path.startsWith("/services/")) {
      return `/${slug}${path.replace("/services/", "/listings/")}${suffix}`;
    }
  }

  if (portal === "customer") {
    if (path === "/campaigns" || path.startsWith("/campaigns/")) return `/dashboard${suffix}`;
    if (path === "/account") return `/profile${suffix}`;
    if (path === "/provider" || path.startsWith("/provider/")) {
      const rest = path === "/provider" ? "/" : path;
      return `${origin("provider")}${rest}${suffix}`;
    }
    if (path === "/admin" || path.startsWith("/admin/")) {
      const rest = path === "/admin" ? "/dashboard" : path.slice("/admin".length) || "/dashboard";
      return `${origin("admin")}${rest}${suffix}`;
    }
  }

  if (portal === "provider" || portal === "partner") {
    if (path === "/admin" || path.startsWith("/admin/")) {
      const rest = path === "/admin" ? "/dashboard" : path.slice("/admin".length) || "/dashboard";
      return `${origin("admin")}${rest}${suffix}`;
    }
    if (path === "/campaigns" || path === "/dashboard") {
      if (portal === "partner" && path === "/dashboard") return `/dashboard${suffix}`;
      return `${origin("customer")}/dashboard${suffix}`;
    }
  }

  if (portal === "public") {
    if (path === "/campaigns" || path === "/dashboard") {
      return `${origin("customer")}/dashboard${suffix}`;
    }
    if (path === "/profile") {
      return `${origin("customer")}/profile${suffix}`;
    }
    if (path === "/provider" || path.startsWith("/provider/")) {
      const slug = path.split("/").filter(Boolean)[1];
      if (slug) return `${partnerOrigin(slug, window.location.host, window.location.protocol.replace(":", ""))}/dashboard${suffix}`;
      const rest = path === "/provider" ? "/" : path;
      return `${origin("provider")}${rest}${suffix}`;
    }
    if (path === "/admin" || path.startsWith("/admin/")) {
      const rest = path === "/admin" ? "/dashboard" : path.slice("/admin".length) || "/dashboard";
      return `${origin("admin")}${rest}${suffix}`;
    }
  }

  return href;
}

export function goToHref(href: string, push: (value: string) => void) {
  const next = toPublicHref(href);
  if (next.startsWith("http")) {
    window.location.href = next;
    return;
  }
  push(next);
}
