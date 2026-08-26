import { NextResponse } from "next/server";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { uploadPhotoToStorage } from "@/lib/storage";

function slugify(title: string): string {
  const withoutUmlauts = title
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");

  return withoutUmlauts
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }

  const form = await request.formData();
  const title = String(form.get("title") || "").trim();
  const content = String(form.get("content") || "").trim();
  const authorName = String(form.get("authorName") || "Samantha").trim();
  const publishNow = form.get("publishNow") === "true";
  const cover = form.get("cover");

  if (!title || !content) {
    return NextResponse.json({ error: "Titel und Text sind Pflichtfelder." }, { status: 400 });
  }

  let coverPath: string | null = null;
  if (cover instanceof Blob && cover.size > 0) {
    coverPath = await uploadPhotoToStorage(cover, "blog");
  }

  const supabase = createAdminClient();
  const baseSlug = slugify(title) || "beitrag";
  let slug = baseSlug;
  for (let i = 2; i < 50; i++) {
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!existing) break;
    slug = `${baseSlug}-${i}`;
  }

  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("blog_posts")
    .insert({
      slug,
      title,
      content,
      author_name: authorName || "Samantha",
      cover_image_path: coverPath,
      status: publishNow ? "approved" : "pending",
      published_at: publishNow ? now : null,
    })
    .select("id")
    .single();

  if (error) {
    return NextResponse.json({ error: "Beitrag konnte nicht gespeichert werden." }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: data.id });
}
