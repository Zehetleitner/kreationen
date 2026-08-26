import "server-only";
import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

/**
 * Supabase-Client mit dem GEHEIMEN Service-Role-Key. Umgeht Row Level
 * Security vollständig – deshalb ausschließlich serverseitig verwenden
 * (Route Handlers, Server Components, Server Actions) und niemals an den
 * Browser durchreichen. Jede Funktion, die diesen Client benutzt, muss
 * selbst prüfen, ob die anfragende Person die nötigen Rechte hat.
 */
export function createAdminClient() {
  return createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
