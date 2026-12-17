import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Runtime env that works both in `astro dev` (Vite → import.meta.env) and in
// Vercel serverless functions (process.env). Server-only — never import from a
// prerendered/public component.
export function env(key: string): string | undefined {
  const fromProc = typeof process !== "undefined" ? process.env[key] : undefined;
  return fromProc ?? (import.meta.env as Record<string, string | undefined>)[key];
}

// Admin password — UNSET = admin is open (the chosen "no auth to start"). Set
// ADMIN_ENTRY (preferred) or ADMIN_PASSWORD (legacy) to require a login at
// /admin; nothing else changes. /admin stays reachable on the web either way.
export function adminPassword(): string | undefined {
  const p = env("ADMIN_ENTRY") ?? env("ADMIN_PASSWORD");
  return p && p.length > 0 ? p : undefined;
}

// Cookie value derived from the password (never store the raw password).
export function authToken(pw: string): string {
  return createHash("sha256").update("bb-v2-admin:" + pw).digest("hex");
}

export const AUTH_COOKIE = "bb_admin";

// Constant-time string comparison (password and session cookie checks), so
// response timing can't leak how much of a guess was right.
export function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb) && a.length === b.length;
}

// Admin session cookie: "<issued-at ms>.<HMAC>". The HMAC key is
// ADMIN_SESSION_SECRET when set (rotate it to log every session out), else the
// password itself. Sessions expire server-side after SESSION_MAX_AGE_S, and a
// stolen cookie no longer equals a plain hash of the password.
export const SESSION_MAX_AGE_S = 60 * 60 * 24 * 30;
function sessionKey(pw: string): string {
  return env("ADMIN_SESSION_SECRET") || "bb-v2-admin:" + pw;
}
function sessionMac(pw: string, iat: string): string {
  return createHmac("sha256", sessionKey(pw)).update("admin-session:" + iat).digest("hex");
}
export function makeSession(pw: string): string {
  const iat = String(Date.now());
  return `${iat}.${sessionMac(pw, iat)}`;
}
export function validSession(cookie: string, pw: string): boolean {
  const m = /^(\d{13})\.([a-f0-9]{64})$/.exec(cookie);
  if (!m) return false;
  const age = Date.now() - Number(m[1]);
  if (age < 0 || age > SESSION_MAX_AGE_S * 1000) return false;
  return safeEqual(m[2], sessionMac(pw, m[1]));
}

// True on Vercel (preview or production). Used to fail closed when no admin
// password is configured there.
export const ON_VERCEL_RUNTIME = typeof process !== "undefined" && !!process.env.VERCEL;
