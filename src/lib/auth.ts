import "server-only";
import { getSessionUser } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEMO_MODE, currentDemoRole } from "@/lib/demoMode";
import type { Profile } from "@/lib/types";

/** Eingeloggte Person inkl. Profil (Admin-/Bewerter-Status), oder null. */
export async function getCurrentProfile(): Promise<Profile | null> {
  if (DEMO_MODE) {
    const role = currentDemoRole();
    if (role === "guest") return null;
    return {
      id: "demo-user",
      email: role === "admin" ? "simon.zehetleitner@gmail.com" : "oma.erika@beispiel.de",
      is_admin: role === "admin",
      is_reviewer: true,
    };
  }

  const user = await getSessionUser();
  if (!user) return null;

  const supabase = createAdminClient();
  const { data } = await supabase
    .from("profiles")
    .select("id, email, is_admin, is_reviewer")
    .eq("id", user.id)
    .maybeSingle();

  if (!data) {
    // Profil sollte per Trigger existieren; als Fallback trotzdem
    // minimal antworten, statt die Seite abstürzen zu lassen.
    return { id: user.id, email: user.email, is_admin: false, is_reviewer: false };
  }

  return data as Profile;
}

export async function requireAdmin(): Promise<Profile> {
  const profile = await getCurrentProfile();
  if (!profile || !profile.is_admin) {
    throw new AuthError("Dieser Bereich ist nur für Simon und Samantha.");
  }
  return profile;
}

export class AuthError extends Error {}
