import { NextResponse } from "next/server";
import { createSessionClient } from "@/lib/supabase/server";

// Wird aufgerufen, wenn jemand auf den Login-Link in der E-Mail klickt.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const redirectTo = url.searchParams.get("next") || "/";

  if (code) {
    const supabase = await createSessionClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(redirectTo, url.origin));
}
