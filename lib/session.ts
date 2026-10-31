import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

// Minimal signed-cookie session — replaces NextAuth for the /account sign-in
// flow. NextAuth's Email provider produces callback URLs shaped like
// /api/auth/callback/nodemailer?callbackUrl=...&token=... which Chrome's
// real-time phishing heuristics flagged as "Dangerous site" on this brand-new
// domain (long token + redirect param + zero domain history — a classic
// phishing-URL shape, even though the domain itself isn't blacklisted). This
// gives us full control over the link shape instead: a short, plain
// /verify?t=<token> with no redirect parameter at all.

const COOKIE_NAME = "digitallab_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

function secret(): string {
  const s = process.env.NEXTAUTH_SECRET;
  if (!s) throw new Error("Missing NEXTAUTH_SECRET (reused as session secret)");
  return s;
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function createSession(email: string): Promise<void> {
  const expires = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = `${email}.${expires}`;
  const value = `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`;

  const store = await cookies();
  store.set(COOKIE_NAME, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_TTL_SECONDS,
    path: "/",
  });
}

export async function getSessionEmail(): Promise<string | null> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  if (!value) return null;

  const [encodedPayload, signature] = value.split(".");
  if (!encodedPayload || !signature) return null;

  const payload = Buffer.from(encodedPayload, "base64url").toString();
  if (!safeEqual(sign(payload), signature)) return null;

  // Split on the last "." — email addresses routinely contain dots
  // themselves (e.g. "nathaniel.chen@me.com"), so a naive full split would
  // misparse the email/expiry boundary.
  const lastDot = payload.lastIndexOf(".");
  const email = payload.slice(0, lastDot);
  const expires = Number(payload.slice(lastDot + 1));
  if (!email || lastDot === -1 || !Number.isFinite(expires) || Date.now() > expires) {
    return null;
  }

  return email;
}

export async function clearSession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
