import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function PATCH(request: Request, ctx: RouteContext<"/api/admin/messages/[id]">) {
  try {
    await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }
  const { id } = await ctx.params;
  const json = await request.json().catch(() => ({}));
  const read = Boolean(json?.read);

  const supabase = createAdminClient();
  const { error } = await supabase.from("contact_messages").update({ read }).eq("id", id);
  if (error) return NextResponse.json({ error: "Konnte nicht aktualisiert werden." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
