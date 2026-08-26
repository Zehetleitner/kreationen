import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { getOrCreateVisitorId } from "@/lib/visitor";

const bodySchema = z.object({
  photoId: z.string().uuid(),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }
  const { photoId } = parsed.data;

  const visitorId = await getOrCreateVisitorId();
  const supabase = createAdminClient();

  const { data: photo } = await supabase
    .from("photos")
    .select("id, status")
    .eq("id", photoId)
    .maybeSingle();
  if (!photo || photo.status !== "approved") {
    return NextResponse.json({ error: "Foto nicht gefunden." }, { status: 404 });
  }

  const { data: existing } = await supabase
    .from("likes")
    .select("id")
    .eq("photo_id", photoId)
    .eq("visitor_id", visitorId)
    .maybeSingle();

  if (existing) {
    await supabase.from("likes").delete().eq("id", existing.id);
  } else {
    await supabase.from("likes").insert({ photo_id: photoId, visitor_id: visitorId });
  }

  const { count } = await supabase
    .from("likes")
    .select("id", { count: "exact", head: true })
    .eq("photo_id", photoId);

  return NextResponse.json({ liked: !existing, count: count ?? 0 });
}
