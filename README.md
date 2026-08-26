# Kreationen

Die Foto- und Blog-Website für handgenähte Babykleidung, erreichbar unter
[kreationen.zehetleitner.ch](https://kreationen.zehetleitner.ch): Galerie mit
Likes, Bewertungen für einen engeren Kreis mit Login, Blog mit offenen
Kommentaren, Kontaktformular mit E-Mail-Versand, und ein Admin-Bereich zum
Hochladen und Freigeben neuer Inhalte.

Eine ausführliche, nicht-technische Einrichtungsanleitung liegt als
`EINRICHTUNG.md` in diesem Ordner (und wurde separat mitgeschickt).

## Technik

- [Next.js](https://nextjs.org) 16 (App Router) + TypeScript + Tailwind CSS 4
- [Supabase](https://supabase.com): Postgres-Datenbank, Login (Magic Link),
  Datei-Speicher für die Fotos
- [Resend](https://resend.com): E-Mail-Versand für das Kontaktformular
- Hosting: [Vercel](https://vercel.com)

## Lokal entwickeln

```bash
npm install
cp .env.example .env.local   # Werte eintragen, siehe EINRICHTUNG.md
npm run dev
```

Ohne echtes Supabase-Projekt lässt sich die Seite trotzdem mit Beispieldaten
anschauen:

```bash
DEMO_MODE=true DEMO_ROLE=admin npm run dev
```

`DEMO_ROLE` kann `guest`, `reviewer` oder `admin` sein. Im Demo-Modus werden
nie echte Daten gelesen oder geschrieben – nur Beispielinhalte aus
`src/lib/demoData.ts`.

## Projektstruktur

```
src/app/                 Seiten (App Router)
src/app/api/              Route Handlers (Formulare, Likes, Admin-Aktionen)
src/app/admin/            Geschützter Admin-Bereich
src/components/           Wiederverwendbare UI-Bausteine
src/lib/                  Datenzugriff, Supabase-Clients, Hilfsfunktionen
supabase/schema.sql        Komplettes Datenbank-Schema inkl. Row Level Security
```

## Einrichtung & Deployment

Siehe `EINRICHTUNG.md` – Schritt für Schritt, ohne Vorwissen nötig.
