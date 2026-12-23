import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  adminInternalPath,
  adminPublicPath,
  customerInternalPath,
  detectPortal,
  isPartnerPublicPath,
  isSharedPath,
  partnerOrigin,
  partnerSlugFromHost,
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
      return NextResponse.redirect(new URL("/login", portalOrigin("public", host, proto)));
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

  if (portal === "provider") {
    const segments = pathname.split("/").filter(Boolean);
    const slug = segments[0] && !["login", "select-workspace", "onboarding", "invite", "api", "access-denied"].includes(segments[0])
      ? segments[0]
      : request.cookies.get("adpinz-workspace-slug")?.value;
    if (slug) {
      const rest = segments[0] === slug ? `/${segments.slice(1).join("/") || "dashboard"}` : pathname === "/" ? "/dashboard" : pathname;
      return NextResponse.redirect(new URL(`${rest}${search}`, partnerOrigin(slug, host, proto)));
    }
    return NextResponse.redirect(new URL("/login", portalOrigin("public", host, proto)));
  }

  const slug = partnerSlugFromHost(host);
  if (!slug) {
    return rewriteWithHeaders(request, "/partner-site/missing");
  }

  if (pathname === "/services" || pathname.startsWith("/services/")) {
    const rest = pathname.replace(/^\/services/, "/listings") || "/listings";
    return NextResponse.redirect(new URL(`${rest}${search}`, request.url));
  }

  if (isSharedPath(pathname) || pathname.startsWith("/partner-site")) {
    if (needsAuth(pathname) && !hasSession(request) && pathname !== "/login") return loginRedirect(request, nextPath);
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
      if (!hasSession(request)) return loginRedirect(request, nextPath);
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
    return NextResponse.redirect(new URL("/access-denied", request.url));
  }

  const rest = pathname.replace(/^\/+/, "") || "dashboard";
  if (!hasSession(request)) return loginRedirect(request, nextPath);
  return rewriteWithHeaders(request, providerInternalPath(rest), {
    "x-adpinz-provider-slug": slug,
    "x-adpinz-public-path": nextPath,
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
