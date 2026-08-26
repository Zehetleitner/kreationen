/**
 * Vorschau-Modus mit Beispieldaten – zeigt die Seite mit erfundenen Fotos an,
 * ganz ohne Supabase-Projekt. Praktisch, um das Design/Layout anzuschauen,
 * bevor die echte Einrichtung (siehe README) gemacht wird.
 *
 * Aktivieren: DEMO_MODE=true in .env.local setzen.
 * In einer echten Bereitstellung bleibt das immer aus, weil diese
 * Umgebungsvariable dort nie gesetzt wird.
 */
export const DEMO_MODE = process.env.DEMO_MODE === "true";

export type DemoRole = "guest" | "reviewer" | "admin";

export function currentDemoRole(): DemoRole {
  const role = process.env.DEMO_ROLE;
  if (role === "reviewer" || role === "admin") return role;
  return "guest";
}
