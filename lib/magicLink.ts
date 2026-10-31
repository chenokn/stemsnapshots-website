import { randomBytes } from "crypto";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabase";

const TOKEN_TTL_MS = 15 * 60 * 1000; // 15 minutes
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendMagicLink(
  email: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const trimmed = email.trim().toLowerCase();
  if (!EMAIL_RE.test(trimmed)) {
    return { ok: false, error: "That email address doesn't look right." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("sendMagicLink missing RESEND_API_KEY");
    return { ok: false, error: "Sign-in is temporarily unavailable." };
  }

  const token = randomBytes(24).toString("hex");
  const supabase = supabaseAdmin();
  const { error: insertError } = await supabase.from("magic_links").insert({
    token,
    email: trimmed,
    expires_at: new Date(Date.now() + TOKEN_TTL_MS).toISOString(),
  });

  if (insertError) {
    console.error("Failed to create magic link", insertError);
    return { ok: false, error: "Couldn't start sign-in. Please try again." };
  }

  const appUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  // Deliberately short and plain — no "callback", no provider name, no
  // redirect parameter. See lib/session.ts for why this shape matters.
  const url = `${appUrl}/verify?t=${token}`;

  const resend = new Resend(apiKey);
  const from = process.env.FEEDBACK_FROM_EMAIL || "hello@mail.stemsnapshots.com";
  const { error: emailError } = await resend.emails.send({
    from,
    to: trimmed,
    subject: "Sign in to your Digital Lab account",
    text: `Sign in here: ${url}\n\nThis link expires in 15 minutes and can only be used once.`,
    html: `<p><a href="${url}">Sign in to Digital Lab</a></p><p>This link expires in 15 minutes and can only be used once.</p>`,
  });

  if (emailError) {
    console.error("Failed to send magic link email", emailError);
    return { ok: false, error: "Couldn't send the sign-in email. Please try again." };
  }

  return { ok: true };
}

export async function verifyMagicLinkToken(
  token: string,
): Promise<string | null> {
  if (!token) return null;

  const supabase = supabaseAdmin();
  const { data: row, error } = await supabase
    .from("magic_links")
    .select("email, expires_at, used")
    .eq("token", token)
    .maybeSingle();

  if (error || !row || row.used || new Date(row.expires_at) < new Date()) {
    return null;
  }

  const { error: markUsedError } = await supabase
    .from("magic_links")
    .update({ used: true })
    .eq("token", token);
  if (markUsedError) {
    console.error("Failed to mark magic link used", markUsedError);
    return null;
  }

  return row.email;
}
