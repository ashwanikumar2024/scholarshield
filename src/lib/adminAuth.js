import crypto from "crypto";
import { cookies } from "next/headers";

// Separate from the student-facing session system in "@/lib/auth".
// Admin credentials come from environment variables, not the users table.
export const ADMIN_SESSION_COOKIE = "scholarshield_admin_session";

const getAdminSecret = () =>
  process.env.ADMIN_AUTH_SECRET ||
  process.env.AUTH_SECRET ||
  "scholarshield-admin-local-dev-secret-2026";

function getAdminCredentials() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  return { email, password };
}

export function verifyAdminCredentials(email, password) {
  const creds = getAdminCredentials();
  if (!creds.email || !creds.password) return false;

  const normalizedEmail = (email || "").trim().toLowerCase();
  const emailBuf = Buffer.from(normalizedEmail);
  const expectedEmailBuf = Buffer.from(creds.email);
  const emailMatches =
    emailBuf.length === expectedEmailBuf.length &&
    crypto.timingSafeEqual(emailBuf, expectedEmailBuf);

  const passwordBuf = Buffer.from(password || "");
  const expectedPasswordBuf = Buffer.from(creds.password);
  const passwordMatches =
    passwordBuf.length === expectedPasswordBuf.length &&
    crypto.timingSafeEqual(passwordBuf, expectedPasswordBuf);

  return emailMatches && passwordMatches;
}

export function createAdminSessionToken(email) {
  const payload = {
    role: "admin",
    email,
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hour admin session
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token) {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  const expectedSig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(encoded)
    .digest("base64url");

  if (sig !== expectedSig) return null;

  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (payload.role !== "admin") return null;
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}
