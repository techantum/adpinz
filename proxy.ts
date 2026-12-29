import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  adminInternalPath,
  adminPublicPath,
  customerInternalPath,
  detectPortal,
  isPartnerPublicPath,
  isReservedProviderSegment,
  isSharedPath,
  partnerOrigin,
  partnerSlugFromHost,
  portalOrigin,
  providerInternalPath,
  useAdminPaths,
  usePortalPaths,
} from "@/lib/portal";

const protectedPrefixes = [
  "/admin",
  "/provider",
  "/campaigns",
  "/dashboard",
  "/select-role",
  "/select-workspace",
  "/onboarding",
  "/invite",
  "/account",
  "/cart",
  "/profile",
  "/bookings",
  "/agents",
  "/my-partners",
  "/notifications",
];

function requestProto(request: NextRequest) {
  return request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "") || "http";
}

function hasSession(request: NextRequest) {
  return Boolean(
    request.cookies.get("authjs.session-token") || request.cookies.get("__Secure-authjs.session-token")
  );
}

function rewriteWithHeaders(request: NextRequest, pathname: string, extra?: Record<string, string>) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  const headers = new Headers(request.headers);
  if (extra) {
    for (const [key, value] of Object.entries(extra)) headers.set(key, value);
  }
  const response = NextResponse.rewrite(url, { request: { headers } });
  const slug = extra?.["x-adpinz-provider-slug"];
  if (slug) {
    response.cookies.set("adpinz-workspace-slug", slug, { path: "/", sameSite: "lax" });
  }
  return response;
}

function needsAuth(pathname: string) {
  return protectedPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function proxy(request: NextRequest) {
  const host = request.headers.get("host");
  const proto = requestProto(request);
  const portal = detectPortal(host);
  const { pathname, search } = request.nextUrl;
  const nextPath = `${pathname}${search}`;
  const redirect = (path: string, target = portal) =>
    NextResponse.redirect(`${portalOrigin(target, host, proto)}${path}`);
  const loginRedirect = () => redirect(`/login?next=${encodeURIComponent(nextPath)}`);

  if (pathname.startsWith("/_next") || pathname.startsWith("/images/") || pathname.startsWith("/uploads/") || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  // Dashboard APIs stay on their own host. Each handler also checks the user's assignment.
  if (pathname.startsWith("/api/")) {
    const area = pathname.split("/")[2];
    if (
      (area === "admin" && portal !== (useAdminPaths ? "public" : "admin")) ||
      (area === "provider" && portal !== (usePortalPaths ? "public" : "provider") && portal !== "partner") ||
      (area === "campaigns" && portal !== (usePortalPaths ? "public" : "customer"))
    ) {
      return NextResponse.json({ error: "Wrong portal." }, { status: 403 });
    }
    return NextResponse.next();
  }

  if (portal !== "public" && portal !== "partner" && (pathname === "/contact" || pathname === "/services" || pathname.startsWith("/services/"))) {
    return redirect(nextPath, "public");
  }

  const slugCookie = request.cookies.get("adpinz-workspace-slug")?.value;
  const workspace = slugCookie && /^[a-z0-9-]+$/.test(slugCookie) && !isReservedProviderSegment(slugCookie) ? slugCookie : null;
  if (portal === "public" && usePortalPaths) {
    const internal = pathname === "/" ? null : customerInternalPath(pathname);
    if ((needsAuth(internal || pathname) || pathname.startsWith("/workspace/")) && !hasSession(request)) return loginRedirect();
    if (pathname === "/workspace/login") return redirect("/login");
    if (pathname === "/workspace") return redirect("/provider");
    if (pathname.startsWith("/workspace/")) {
      const [, , slug, ...rest] = pathname.split("/");
      if (!/^[a-z0-9-]+$/.test(slug)) return redirect("/access-denied");
      const response = redirect(`${providerInternalPath(rest.join("/"))}${search}`);
      response.cookies.set("adpinz-workspace-slug", slug, { path: "/", httpOnly: true, secure: proto === "https", sameSite: "lax" });
      return response;
    }
    if (workspace && (pathname === "/provider" || pathname.startsWith("/provider/"))) {
      return rewriteWithHeaders(request, pathname, { "x-adpinz-provider-slug": workspace, "x-adpinz-public-path": nextPath });
    }
    return internal && internal !== pathname ? rewriteWithHeaders(request, internal) : NextResponse.next();
  }

  if (portal === "public") {
    if (/^\/listings\/[^/]+\/?$/.test(pathname)) {
      return redirect(`${pathname.replace("/listings/", "/services/")}${search}`);
    }
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      if (useAdminPaths) return hasSession(request) ? NextResponse.next() : loginRedirect();
      return redirect(`${adminPublicPath(pathname)}${search}`, "admin");
    }
    if (pathname === "/workspace" || pathname.startsWith("/workspace/")) {
      return redirect(`${pathname.slice("/workspace".length) || "/"}${search}`, "provider");
    }
    if (pathname === "/provider" || pathname.startsWith("/provider/")) {
      const rest = pathname === "/provider" || pathname === "/provider/dashboard" ? "/" : pathname;
      return redirect(`${rest}${search}`, "provider");
    }
    if (pathname === "/campaigns" || pathname === "/dashboard") {
      return redirect(`/dashboard${search}`, "customer");
    }
    if (customerInternalPath(pathname) && !["/", "/cart", "/account"].includes(pathname) && !isSharedPath(pathname)) {
      return redirect(nextPath, "customer");
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect();
    return NextResponse.next();
  }

  if (portal === "customer") {
    if (pathname === "/") return redirect(`/dashboard${search}`);
    if (pathname === "/cart") return redirect(nextPath, "public");
    if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname === "/provider" || pathname.startsWith("/provider/")) {
      return redirect("/access-denied");
    }
    if (!isSharedPath(pathname)) {
      const internal = customerInternalPath(pathname);
      if (!internal && !pathname.startsWith("/campaigns") && !pathname.startsWith("/account")) {
        return redirect("/", "public");
      }
      if ((needsAuth(internal || pathname) || pathname === "/dashboard") && !hasSession(request)) {
        return loginRedirect();
      }
      if (internal && internal !== pathname) return rewriteWithHeaders(request, internal);
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect();
    return NextResponse.next();
  }

  if (portal === "admin") {
    if (pathname === "/") return redirect(`/dashboard${search}`);
    if (pathname === "/provider" || pathname.startsWith("/provider/")) {
      return redirect("/access-denied");
    }
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return redirect(`${adminPublicPath(pathname)}${search}`);
    }
    if (!isSharedPath(pathname)) {
      const internal = adminInternalPath(pathname);
      if (!internal) return redirect("/dashboard");
      if (!hasSession(request)) return loginRedirect();
      if (internal !== pathname) return rewriteWithHeaders(request, internal);
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect();
    return NextResponse.next();
  }

  if (portal === "provider") {
    if (pathname === "/" || pathname === "/dashboard") {
      if (!hasSession(request)) return redirect("/login");
      return redirect(`${workspace ? `/${workspace}/dashboard` : "/provider/dashboard"}${search}`);
    }

    if (pathname === "/provider" || pathname.startsWith("/provider/")) {
      if (workspace) {
        const rest = pathname.replace(/^\/provider\/?/, "") || "dashboard";
        return redirect(`/${workspace}/${rest}${search}`);
      }
      if (!hasSession(request)) return loginRedirect();
      return rewriteWithHeaders(request, pathname === "/provider" ? "/provider/dashboard" : pathname, {
        "x-adpinz-public-path": nextPath,
      });
    }

    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return redirect("/access-denied");
    }

    if (isSharedPath(pathname)) {
      if (needsAuth(pathname) && !hasSession(request) && pathname !== "/login") return loginRedirect();
      return NextResponse.next();
    }

    const segments = pathname.split("/").filter(Boolean);
    const slug = segments[0] || "";
    if (!slug || isReservedProviderSegment(slug)) {
      return redirect("/login");
    }
    const rest = segments.slice(1).join("/") || "dashboard";
    if (!hasSession(request)) return loginRedirect();
    return rewriteWithHeaders(request, providerInternalPath(rest), {
      "x-adpinz-provider-slug": slug,
      "x-adpinz-public-path": nextPath,
    });
  }

  const slug = partnerSlugFromHost(host);
  if (!slug) {
    return rewriteWithHeaders(request, "/partner-site/missing");
  }

  if (pathname === "/services" || pathname.startsWith("/services/") || pathname === "/search" || pathname.startsWith("/search/")) {
    const rest = pathname.replace(/^\/(services|search)/, "/listings") || "/listings";
    return NextResponse.redirect(new URL(`${rest}${search}`, request.url));
  }

  if (isSharedPath(pathname) || pathname.startsWith("/partner-site")) {
    if (needsAuth(pathname) && !hasSession(request) && pathname !== "/login") return loginRedirect();
    return rewriteWithHeaders(request, pathname, {
      "x-adpinz-provider-slug": slug,
      "x-adpinz-public-path": nextPath,
    });
  }

  if (isPartnerPublicPath(pathname)) {
    if (pathname === "/") {
      return rewriteWithHeaders(request, "/partner-site", {
        "x-adpinz-provider-slug": slug,
        "x-adpinz-public-path": nextPath,
      });
    }
    if (pathname === "/listings" || pathname.startsWith("/listings/")) {
      const rest = pathname === "/listings" ? "/partner-site/listings" : `/partner-site${pathname}`;
      return rewriteWithHeaders(request, rest, {
        "x-adpinz-provider-slug": slug,
        "x-adpinz-public-path": nextPath,
      });
    }
    if (pathname === "/cart" || pathname.startsWith("/cart/")) {
      if (!hasSession(request)) return loginRedirect();
      return rewriteWithHeaders(request, pathname, {
        "x-adpinz-provider-slug": slug,
        "x-adpinz-public-path": nextPath,
      });
    }
    return rewriteWithHeaders(request, pathname, {
      "x-adpinz-provider-slug": slug,
      "x-adpinz-public-path": nextPath,
    });
  }

  if (pathname === "/provider" || pathname.startsWith("/provider/")) {
    const rest = pathname.replace(/^\/provider\/?/, "") || "dashboard";
    return NextResponse.redirect(new URL(`/${rest}${search}`, request.url));
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return redirect("/access-denied");
  }

  const rest = pathname.replace(/^\/+/, "") || "dashboard";
  if (!hasSession(request)) return loginRedirect();
  return rewriteWithHeaders(request, providerInternalPath(rest), {
    "x-adpinz-provider-slug": slug,
    "x-adpinz-public-path": nextPath,
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
