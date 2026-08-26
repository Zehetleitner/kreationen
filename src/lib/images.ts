import { env, STORAGE_BUCKET } from "@/lib/env";

export function publicImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  // Lokale Vorschau-/Demo-Bilder (z. B. /demo/socken.svg) unverändert durchreichen.
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `${env.supabaseUrl}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
}
