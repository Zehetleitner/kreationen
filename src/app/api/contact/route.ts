import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendContactNotification } from "@/lib/email";

const bodySchema = z.object({
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email(),
  message: z.string().trim().min(1).max(4000),
  // Honeypot gegen Spam-Bots.
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  const json = await request.json().catch(() => null);
  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Bitte alle Felder korrekt ausfüllen." },
      { status: 400 }
    );
  }
  const { name, email, message } = parsed.data;

  const supabase = createAdminClient();
  const { data: inserted, error } = await supabase
    .from("contact_messages")
    .insert({ name, email, message })
    .select("id")
    .single();

  if (error || !inserted) {
    return NextResponse.json(
      { error: "Nachricht konnte nicht gespeichert werden. Bitte später erneut versuchen." },
      { status: 500 }
    );
  }

  try {
    await sendContactNotification({ name, email, message });
    await supabase.from("contact_messages").update({ email_sent: true }).eq("id", inserted.id);
  } catch {
    // Nachricht ist in der Datenbank sicher gespeichert – der E-Mail-Versand
    // war nur "nice to have" und darf die Anfrage nicht scheitern lassen.
  }

  return NextResponse.json({ ok: true });
}
