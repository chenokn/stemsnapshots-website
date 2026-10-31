import { NextRequest, NextResponse } from "next/server";
import { verifyMagicLinkToken } from "@/lib/magicLink";
import { createSession } from "@/lib/session";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("t") ?? "";
  const appUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

  const email = await verifyMagicLinkToken(token);
  if (!email) {
    return NextResponse.redirect(`${appUrl}/account?error=invalid-link`);
  }

  await createSession(email);
  return NextResponse.redirect(`${appUrl}/account`);
}
