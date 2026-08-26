import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

const bodySchema = z.object({
  postId: z.string().uuid(),
  name: z.string().trim().min(1).max(80),
  comment: z.string().trim().min(1).max(1000),
  // Honeypot-Feld gegen einfache Spam-Bots: bleibt für Menschen unsichtbar
  // und leer; ist es ausgefüllt, ist es kein Mensch.
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Bitte Name und Kommentar ausfüllen." }, { status: 400 });
  }
  const { postId, name, comment } = parsed.data;

  const supabase = createAdminClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("id, status")
    .eq("id", postId)
    .maybeSingle();
  if (!post || post.status !== "approved") {
    return NextResponse.json({ error: "Beitrag nicht gefunden." }, { status: 404 });
  }

  const { error } = await supabase
    .from("blog_comments")
    .insert({ blog_post_id: postId, name, comment });

  if (error) {
    return NextResponse.json({ error: "Konnte Kommentar nicht speichern." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
