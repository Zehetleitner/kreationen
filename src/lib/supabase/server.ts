import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";

/**
 * Supabase-Client mit dem öffentlichen (anon) Key, gebunden an die Cookies
 * der aktuellen Anfrage. Damit lässt sich NUR feststellen, wer gerade
 * eingeloggt ist (per JWT-Claims) – für alle eigentlichen Datenzugriffe wird
 * bewusst der Admin-Client (lib/supabase/admin.ts) verwendet, siehe dort.
 *
 * In Server Components dürfen Cookies nicht gesetzt werden (Next.js wirft
 * dann einen Fehler); das ist unkritisch, weil das eigentliche Session-
 * Refresh bereits in `proxy.ts` passiert.
 */
export async function createSessionClient() {
  const cookieStore = await cookies();

  return createServerClient(env.supabaseUrl, env.supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // In einer Server Component (kein Route Handler / Server Action)
          // können Cookies nicht geschrieben werden – das übernimmt proxy.ts.
        }
      },
    },
  });
}

export type SessionUser = {
  id: string;
  email: string;
};

/** Liefert den eingeloggten Nutzer (verifiziert per JWT), oder null. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const supabase = await createSessionClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) return null;
  const { sub, email } = data.claims;
  if (!sub || !email) return null;
  return { id: sub, email };
}
