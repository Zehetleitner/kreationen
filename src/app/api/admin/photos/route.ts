import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { uploadPhotoToStorage } from "@/lib/storage";

export async function POST(request: Request) {
  let admin;
  try {
    admin = await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ error: err.message }, { status: 403 });
    }
    throw err;
  }

  const form = await request.formData();
  const image = form.get("image");
  const title = String(form.get("title") || "").trim();
  const description = String(form.get("description") || "").trim();
  const categoryId = String(form.get("categoryId") || "") || null;
  const isGift = form.get("isGift") === "true";
  const publishNow = form.get("publishNow") === "true";
  const width = Number(form.get("width")) || null;
  const height = Number(form.get("height")) || null;

  if (!(image instanceof Blob) || !title) {
    return NextResponse.json({ error: "Bild und Titel sind Pflichtfelder." }, { status: 400 });
  }

  const path = await uploadPhotoToStorage(image, "fotos");

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("photos")
    .insert({
      title,
      description: description || null,
      category_id: categoryId,
      is_gift: isGift,
      image_path: path,
      image_width: width,
      image_height: height,
      status: publishNow ? "approved" : "pending",
      approved_at: publishNow ? new Date().toISOString() : null,
      uploaded_by: admin.id,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: "Foto konnte nicht gespeichert werden." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data.id });
}
