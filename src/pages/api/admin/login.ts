export const prerender = false;
import type { APIRoute } from "astro";
import {
  adminPassword,
  makeSession,
  safeEqual,
  AUTH_COOKIE,
  ON_VERCEL_RUNTIME,
  SESSION_MAX_AGE_S,
} from "../../../lib/admin/env";

export const POST: APIRoute = async ({ request, redirect, cookies }) => {
  const form = await request.formData();
  const pw = adminPassword();
  // No password configured: open in local dev only; on Vercel, refuse.
  if (!pw) return ON_VERCEL_RUNTIME ? new Response("Admin is not configured.", { status: 503 }) : redirect("/admin");
  if (safeEqual(String(form.get("password") ?? "").slice(0, 200), pw)) {
    cookies.set(AUTH_COOKIE, makeSession(pw), {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: true,
      maxAge: SESSION_MAX_AGE_S,
    });
    return redirect("/admin");
  }
  // Slow every wrong guess down (stateless brake; real rate limiting belongs
  // in the Vercel Firewall).
  await new Promise((r) => setTimeout(r, 1500));
  return redirect("/admin/login?bad=1");
};
