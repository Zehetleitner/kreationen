import "server-only";
import { Resend } from "resend";
import { env } from "@/lib/env";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendContactNotification(input: {
  name: string;
  email: string;
  message: string;
}) {
  const resend = new Resend(env.resendApiKey);

  const html = `
    <div style="font-family: sans-serif; line-height: 1.6; color: #23312e;">
      <h2 style="margin: 0 0 12px;">Neue Nachricht über das Kontaktformular</h2>
      <p><strong>Von:</strong> ${escapeHtml(input.name)} (${escapeHtml(input.email)})</p>
      <p style="white-space: pre-wrap; background: #eaf7f5; padding: 12px 16px; border-radius: 8px;">${escapeHtml(
        input.message
      )}</p>
      <p style="color: #5c6f6c; font-size: 13px;">Antworten geht direkt an ${escapeHtml(
        input.email
      )} – einfach auf diese Mail antworten.</p>
    </div>
  `;

  return resend.emails.send({
    // Bis eine eigene Domain in Resend verifiziert ist, muss der Absender
    // "onboarding@resend.dev" heißen – siehe Einrichtungsanleitung.
    from: process.env.RESEND_FROM_EMAIL || "Kreationen <onboarding@resend.dev>",
    to: env.contactEmailTo,
    replyTo: input.email,
    subject: `Neue Nachricht von ${input.name} – Kreationen`,
    html,
  });
}
