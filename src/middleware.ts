import { defineMiddleware } from "astro:middleware";
import { adminPassword, validSession, AUTH_COOKIE, ON_VERCEL_RUNTIME } from "./lib/admin/env";

// Gate for the server-rendered routes (/admin, /api/admin, /manage,
// /api/manage). Public pages are prerendered and never reach this.
//  - Write endpoints are POST-only (anything else → 405) and must come from
//    this site: a cross-site Origin header → 403 (CSRF guard; Astro's own
//    checkOrigin is off because of the Vercel proxy host mismatch, so this
//    compares against the forwarded host instead).
//  - /admin needs the signed session cookie. With no password configured the
//    admin is open in local dev only; on Vercel it fails closed (503).
//  - Admin and manage responses are never cached.
export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  const isAdmin = pathname.startsWith("/admin") || pathname.startsWith("/api/admin");
  const isManage = pathname.startsWith("/manage") || pathname.startsWith("/api/manage");
  if (!isAdmin && !isManage) return next();

  const isWriteApi = pathname.startsWith("/api/admin") || pathname.startsWith("/api/manage");
  if (isWriteApi) {
    if (context.request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }
    const origin = context.request.headers.get("origin");
    if (origin) {
      const host =
        context.request.headers.get("x-forwarded-host") ??
        context.request.headers.get("host") ??
        context.url.host;
      let originHost = "";
      try {
        originHost = new URL(origin).host;
      } catch {
        /* malformed → rejected below */
      }
      if (originHost !== host) return new Response("Forbidden", { status: 403 });
    }
  }

  const noStore = async () => {
    const res = await next();
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  };
  if (!isAdmin) return noStore();

  const pw = adminPassword();
  if (!pw) {
    if (ON_VERCEL_RUNTIME) return new Response("Admin is not configured.", { status: 503 });
    return noStore(); // local dev without a password
  }
  if (pathname === "/admin/login" || pathname === "/api/admin/login") return noStore();

  const cookie = context.cookies.get(AUTH_COOKIE)?.value;
  if (cookie && validSession(cookie, pw)) return noStore();
  return context.redirect("/admin/login");
});
