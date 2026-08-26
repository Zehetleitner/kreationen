import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin, AuthError } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSessionUser } from "@/lib/supabase/server";

const bodySchema = z.object({
  email: z.string().trim().email(),
  action: z.enum(["add", "remove"]),
});

export async function POST(request: Request) {
  let admin;
  try {
    admin = await requireAdmin();
  } catch (err) {
    if (err instanceof AuthError) return NextResponse.json({ error: err.message }, { status: 403 });
    throw err;
  }

  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Ungültige E-Mail-Adresse." }, { status: 400 });
  }
  const { email, action } = parsed.data;
  const supabase = createAdminClient();

  if (action === "add") {
    const user = await getSessionUser();
    const { error } = await supabase
      .from("allowed_reviewer_emails")
      .upsert({ email, added_by: user?.id ?? admin.id }, { onConflict: "email" });
    if (error) return NextResponse.json({ error: "Konnte nicht hinzugefügt werden." }, { status: 500 });

    // Falls die Person sich schon einmal angemeldet hat, das Profil gleich mit-aktualisieren
    // (der Datenbank-Trigger deckt nur zukünftige Neu-Anmeldungen ab).
    await supabase.from("profiles").update({ is_reviewer: true }).eq("email", email);
  } else {
    const { error } = await supabase.from("allowed_reviewer_emails").delete().eq("email", email);
    if (error) return NextResponse.json({ error: "Konnte nicht entfernt werden." }, { status: 500 });
    await supabase.from("profiles").update({ is_reviewer: false }).eq("email", email);
  }

  return NextResponse.json({ ok: true });
}
