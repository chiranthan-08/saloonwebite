import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "bt_admin_session";

function getAdminSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "beautytrendz-dev-admin-secret-change-me"
  );
}

export function getExpectedAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "BeautyTrendz@Admin2026";
}

export function createAdminToken(): string {
  const issuedAt = Date.now().toString();
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(issuedAt)
    .digest("hex");
  return `${issuedAt}.${sig}`;
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [issuedAt, sig] = parts;
  const issuedMs = Number(issuedAt);
  if (!Number.isFinite(issuedMs)) return false;
  // 24h session window
  if (Date.now() - issuedMs > 24 * 60 * 60 * 1000) return false;

  const expectedSig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(issuedAt)
    .digest("hex");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token);
}
