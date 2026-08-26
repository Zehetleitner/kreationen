import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(_request: Request, ctx: RouteContext<"/api/admin/blog/[id]/approve">) {
  try {
    await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }
  const { id } = await ctx.params;

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("blog_posts")
    .update({ status: "approved", published_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return NextResponse.json({ error: "Konnte nicht freigegeben werden." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
