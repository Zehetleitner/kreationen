import "server-only";
import { cookies } from "next/headers";

const VISITOR_COOKIE = "km_visitor";
const ONE_YEAR = 60 * 60 * 24 * 365;

/** Nur lesen, nie schreiben – sicher in Server Components verwendbar. */
export async function readVisitorId(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(VISITOR_COOKIE)?.value ?? null;
}

/**
 * Anonyme, zufällige Geräte-ID für Likes ohne Login. Kein Tracking, keine
 * persönlichen Daten – nur ein zufälliger Wert, der verhindert, dass
 * dieselbe Person ein Foto mehrfach liked.
 */
export async function getOrCreateVisitorId(): Promise<string> {
  const cookieStore = await cookies();
  const existing = cookieStore.get(VISITOR_COOKIE)?.value;
  if (existing) return existing;

  const id = crypto.randomUUID();
  try {
    cookieStore.set(VISITOR_COOKIE, id, {
      maxAge: ONE_YEAR,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  } catch {
    // Aufruf aus einer Server Component ohne Schreibzugriff auf Cookies –
    // dann bekommt dieser Request eben eine neue ID beim nächsten Mal.
  }
  return id;
}
