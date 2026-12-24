import crypto from "crypto";
import { cookies } from "next/headers";

const COOKIE = "oneway_admin_session";
const secret = () => process.env.AUTH_SECRET || "development-only-secret";

export function createSession(email: string) {
  const payload = Buffer.from(JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 12 })).toString("base64url");
  const signature = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  cookies().set(COOKIE, `${payload}.${signature}`, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 12, path: "/" });
}

export function getSession() {
  const value = cookies().get(COOKIE)?.value;
  if (!value) return null;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return null;
  const expected = crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { email: string; exp: number };
  return data.exp > Date.now() ? data : null;
}

export function clearSession() { cookies().set(COOKIE, "", { expires: new Date(0), path: "/" }); }
