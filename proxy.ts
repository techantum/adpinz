import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  adminInternalPath,
  adminPublicPath,
  customerInternalPath,
  detectPortal,
  isReservedProviderSegment,
  isSharedPath,
  portalOrigin,
  providerInternalPath,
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
];

function requestProto(request: NextRequest) {
  return request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "") || "http";
}

function hasSession(request: NextRequest) {
  return Boolean(
    request.cookies.get("authjs.session-token") || request.cookies.get("__Secure-authjs.session-token")
  );
}

function loginRedirect(request: NextRequest, nextPath: string) {
  const login = new URL("/login", request.url);
  login.searchParams.set("next", nextPath);
  return NextResponse.redirect(login);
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

  if (pathname.startsWith("/_next") || pathname.startsWith("/images") || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  if (portal === "public") {
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return NextResponse.redirect(new URL(`${adminPublicPath(pathname)}${search}`, portalOrigin("admin", host, proto)));
    }
    if (pathname === "/provider" || pathname.startsWith("/provider/")) {
      const rest = pathname === "/provider" ? "/" : pathname;
      return NextResponse.redirect(new URL(`${rest}${search}`, portalOrigin("provider", host, proto)));
    }
    if (pathname === "/campaigns") {
      return NextResponse.redirect(new URL(`/dashboard${search}`, portalOrigin("customer", host, proto)));
    }
    if (pathname === "/account" || pathname.startsWith("/account/")) {
      const dest = pathname === "/account" ? "/profile" : pathname;
      return NextResponse.redirect(new URL(`${dest}${search}`, portalOrigin("customer", host, proto)));
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect(request, nextPath);
    return NextResponse.next();
  }

  if (portal === "customer") {
    if (pathname === "/") return NextResponse.redirect(new URL("/dashboard", request.url));
    if (pathname === "/admin" || pathname.startsWith("/admin/") || pathname === "/provider" || pathname.startsWith("/provider/")) {
      return NextResponse.redirect(new URL("/access-denied", request.url));
    }
    if (!isSharedPath(pathname) && !pathname.startsWith("/services") && pathname !== "/contact") {
      const internal = customerInternalPath(pathname);
      if (!internal && !pathname.startsWith("/campaigns") && !pathname.startsWith("/account")) {
        return NextResponse.redirect(new URL("/", portalOrigin("public", host, proto)));
      }
      if ((needsAuth(internal || pathname) || pathname === "/dashboard") && !hasSession(request)) {
        return loginRedirect(request, nextPath);
      }
      if (internal && internal !== pathname) return rewriteWithHeaders(request, internal);
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect(request, nextPath);
    return NextResponse.next();
  }

  if (portal === "admin") {
    if (pathname === "/") return NextResponse.redirect(new URL("/dashboard", request.url));
    if (pathname === "/provider" || pathname.startsWith("/provider/")) {
      return NextResponse.redirect(new URL("/access-denied", request.url));
    }
    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return NextResponse.redirect(new URL(`${adminPublicPath(pathname)}${search}`, request.url));
    }
    if (!isSharedPath(pathname)) {
      const internal = adminInternalPath(pathname);
      if (!internal) return NextResponse.redirect(new URL("/dashboard", request.url));
      if (!hasSession(request)) return loginRedirect(request, nextPath);
      if (internal !== pathname) return rewriteWithHeaders(request, internal);
    }
    if (needsAuth(pathname) && !hasSession(request)) return loginRedirect(request, nextPath);
    return NextResponse.next();
  }

  if (pathname === "/") {
    const slug = request.cookies.get("adpinz-workspace-slug")?.value;
    if (slug) return NextResponse.redirect(new URL(`/${slug}/dashboard`, request.url));
    if (!hasSession(request)) return NextResponse.redirect(new URL("/login", request.url));
    return NextResponse.redirect(new URL("/select-workspace", request.url));
  }

  if (pathname === "/provider" || pathname.startsWith("/provider/")) {
    const slug = request.cookies.get("adpinz-workspace-slug")?.value;
    if (slug) {
      const rest = pathname.replace(/^\/provider\/?/, "") || "dashboard";
      return NextResponse.redirect(new URL(`/${slug}/${rest}${search}`, request.url));
    }
    if (!hasSession(request)) return loginRedirect(request, nextPath);
    return rewriteWithHeaders(request, pathname === "/provider" ? "/provider/dashboard" : pathname);
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return NextResponse.redirect(new URL("/access-denied", request.url));
  }

  if (isSharedPath(pathname)) {
    if (needsAuth(pathname) && !hasSession(request) && pathname !== "/login") return loginRedirect(request, nextPath);
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const slug = segments[0] || "";
  if (!slug || isReservedProviderSegment(slug)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  const rest = segments.slice(1).join("/") || "dashboard";
  if (!hasSession(request)) return loginRedirect(request, nextPath);
  return rewriteWithHeaders(request, providerInternalPath(rest), {
    "x-adpinz-provider-slug": slug,
    "x-adpinz-public-path": nextPath,
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
