import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentProfile } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";

const bodySchema = z.object({
  photoId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(1000).optional(),
});

export async function POST(request: Request) {
  const profile = await getCurrentProfile();
  if (!profile) {
    return NextResponse.json({ error: "Bitte zuerst anmelden." }, { status: 401 });
  }
  if (!profile.is_reviewer) {
    return NextResponse.json(
      { error: "Nur Personen aus dem engeren Kreis können bewerten." },
      { status: 403 }
    );
  }

  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Ungültige Bewertung." }, { status: 400 });
  }
  const { photoId, rating, comment } = parsed.data;

  const supabase = createAdminClient();
  const { data: photo } = await supabase
    .from("photos")
    .select("id, status")
    .eq("id", photoId)
    .maybeSingle();
  if (!photo || photo.status !== "approved") {
    return NextResponse.json({ error: "Foto nicht gefunden." }, { status: 404 });
  }

  const { error } = await supabase.from("reviews").upsert(
    {
      photo_id: photoId,
      user_id: profile.id,
      rating,
      comment: comment || null,
    },
    { onConflict: "photo_id,user_id" }
  );

  if (error) {
    return NextResponse.json({ error: "Konnte Bewertung nicht speichern." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
