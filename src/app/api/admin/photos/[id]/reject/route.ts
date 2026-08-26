import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { deletePhotoFromStorage } from "@/lib/storage";

export async function POST(_request: Request, ctx: RouteContext<"/api/admin/photos/[id]/reject">) {
  try {
    await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }
  const { id } = await ctx.params;

  const supabase = createAdminClient();
  const { data: photo } = await supabase
    .from("photos")
    .select("image_path")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase.from("photos").delete().eq("id", id);
  if (error) return NextResponse.json({ error: "Konnte nicht gelöscht werden." }, { status: 500 });

  if (photo?.image_path) {
    await deletePhotoFromStorage(photo.image_path);
  }

  return NextResponse.json({ ok: true });
}
