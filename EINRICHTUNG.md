# Kreationen – Einrichtung Schritt für Schritt

Keine Vorkenntnisse nötig. Rechne mit ca. 30–45 Minuten, du brauchst einen
Computer mit Browser. Es fallen keine Kosten an (alle drei Dienste sind im
kostenlosen Rahmen für eine Seite dieser Größe völlig ausreichend).

Am Ende hast du:

- eine echte, weltweit erreichbare Website unter **kreationen.zehetleitner.ch**
- eine Datenbank für Fotos, Likes, Bewertungen, Blog und Nachrichten
- funktionierenden E-Mail-Versand fürs Kontaktformular
- einen Admin-Bereich, in dem du und Samantha Inhalte hochladen und freigeben

Du brauchst am Ende drei kostenlose Konten: **GitHub**, **Supabase**,
**Resend** – und **Vercel**, wo die Seite am Ende läuft. Da ihr die Adresse
`kreationen.zehetleitner.ch` schon habt (eine Unterdomain von
`zehetleitner.ch`), verbinden wir die in Schritt 5 gleich mit an – dafür
braucht ihr kurz Zugriff auf die DNS-Einstellungen bei eurem
Domain-Anbieter (dort, wo `zehetleitner.ch` verwaltet wird).

---

## Schritt 1 – Den Code auf GitHub legen

GitHub ist der Ort, an dem der Programmcode liegt; Vercel holt sich die Seite
von dort und macht sie live.

1. Entpacke die mitgeschickte Datei `kreationen.zip` auf deinem Computer
   (Doppelklick bzw. Rechtsklick → "Alle extrahieren"/"Entpacken").
2. Gehe auf [github.com](https://github.com) und erstelle kostenlos ein Konto,
   falls du noch keins hast.
3. Klicke oben rechts auf **+** → **New repository**.
4. Name z. B. `kreationen`, Sichtbarkeit **Private** (empfohlen), dann
   **Create repository**.
5. Auf der nächsten Seite auf den Link **uploading an existing file**
   klicken.
6. Öffne den entpackten Ordner auf deinem Computer und ziehe **den kompletten
   Inhalt** (alle Dateien und Unterordner, nicht den Ordner selbst) in das
   Browser-Fenster.
7. Unten **Commit changes** klicken. Fertig – der Code liegt jetzt auf GitHub.

---

## Schritt 2 – Supabase (Datenbank, Login, Fotospeicher)

1. Gehe auf [supabase.com](https://supabase.com) → **Start your project** →
   kostenlos anmelden (am einfachsten mit dem GitHub-Konto von eben).
2. **New project** anlegen: einen Namen vergeben (z. B. „Kreationen"),
   ein Datenbank-Passwort generieren lassen und **irgendwo sicher notieren**,
   Region z. B. Frankfurt (Europe Central) wählen. Erstellung dauert ~2 Minuten.
3. Im Projekt links auf **SQL Editor** → **New query**.
4. Öffne die Datei `supabase/schema.sql` aus dem entpackten Ordner, kopiere
   den kompletten Inhalt und füge ihn im SQL-Editor ein.
5. Rechts unten auf **Run** klicken. Das legt alle Tabellen an, macht Simon
   und Samantha automatisch zu Admins, und legt die Foto-Kategorien an.
6. Prüfen, ob der Fotospeicher entstanden ist: links auf **Storage** – dort
   sollte ein Bucket namens `photos` (öffentlich) zu sehen sein. Falls nicht:
   **New bucket** → Name `photos` → Schalter **Public bucket** aktivieren →
   erstellen.
7. Links auf **Project Settings** (Zahnrad) → **API**. Dort findest du drei
   Werte, die du gleich brauchst:
   - **Project URL** (sieht aus wie `https://xxxxx.supabase.co`)
   - **anon public** Key (manchmal auch „publishable key" genannt)
   - **service_role** Key (manchmal auch „secret key" genannt) – **niemals
     öffentlich teilen**, dieser Schlüssel kann alles in der Datenbank lesen
     und ändern.
8. Noch in den Project Settings: **Authentication** → **URL Configuration**.
   Trag hier vorerst `http://localhost:3000` als Site URL ein – das
   korrigieren wir in Schritt 5, sobald die Seite live ist.

---

## Schritt 3 – Resend (E-Mail-Versand fürs Kontaktformular)

1. Gehe auf [resend.com](https://resend.com) und lege kostenlos ein Konto an.
   **Wichtig:** Meldet euch am besten direkt mit
   `samantha.zehetleitner@gmail.com` an – dann funktionieren
   Kontaktformular-E-Mails an genau diese Adresse sofort, ganz ohne eigene
   Domain.
2. Links auf **API Keys** → **Create API Key** → einen Namen vergeben (z. B.
   „Kreationen") → erstellen. Den angezeigten Schlüssel (beginnt mit
   `re_`) kopieren – er wird nur einmal angezeigt.

   *Falls ihr später die Domain `zehetleitner.ch` (oder eine Unterdomain
   davon) für den E-Mail-Versand in Resend verifiziert, könnt ihr eine eigene
   Absenderadresse einrichten und die Umgebungsvariable `RESEND_FROM_EMAIL`
   setzen. Ohne das funktioniert alles trotzdem – nur der Absender heißt dann
   „Kreationen <onboarding@resend.dev>".*

---

## Schritt 4 – Vercel (die Seite live schalten)

1. Gehe auf [vercel.com](https://vercel.com) → anmelden, am einfachsten mit
   dem GitHub-Konto von Schritt 1.
2. **Add New…** → **Project**.
3. Das Repository `kreationen` auswählen → **Import**.
4. Bei **Environment Variables** folgende Werte eintragen (Name links,
   Wert rechts – aus Schritt 2 und 3):

   | Name | Wert |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | die Project URL aus Supabase |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | der anon/publishable Key |
   | `SUPABASE_SERVICE_ROLE_KEY` | der service_role/secret Key |
   | `RESEND_API_KEY` | der Resend-Schlüssel (beginnt mit `re_`) |
   | `CONTACT_EMAIL_TO` | `samantha.zehetleitner@gmail.com` |
   | `NEXT_PUBLIC_SITE_URL` | `https://kreationen.zehetleitner.ch` |

   Auch wenn die eigene Domain erst in Schritt 5 tatsächlich verbunden wird,
   könnt ihr `NEXT_PUBLIC_SITE_URL` schon jetzt auf die endgültige Adresse
   setzen – das spart später einen Redeploy.

5. **Deploy** klicken. Nach 1–2 Minuten ist die Seite live – vorerst unter
   einer automatisch vergebenen `*.vercel.app`-Adresse, die Vercel dir
   anzeigt. Die richtige Adresse `kreationen.zehetleitner.ch` verbinden wir
   im nächsten Schritt.

---

## Schritt 5 – Die eigene Domain verbinden & letzte Einstellungen

Jetzt verbinden wir `kreationen.zehetleitner.ch` mit der Seite und stellen
Supabase auf die echte Adresse um.

1. In Vercel → euer Projekt → **Settings** → **Domains** → die Adresse
   `kreationen.zehetleitner.ch` eintragen → **Add**.
2. Vercel zeigt euch daraufhin einen DNS-Eintrag an, den ihr setzen müsst
   (meist ein **CNAME** für die Unterdomain `kreationen`, das Ziel zeigt
   Vercel euch direkt an – üblicherweise `cname.vercel-dns.com`). Diesen
   Eintrag trägt ihr dort ein, wo `zehetleitner.ch` verwaltet wird (bei eurem
   Domain-Anbieter, z. B. unter „DNS-Einstellungen" oder „Nameserver-Einträge").
   Falls unklar, wer das ist: das ist die Stelle, bei der `zehetleitner.ch`
   ursprünglich registriert/gekauft wurde.
3. Zurück in Vercel warten, bis neben der Domain ein grünes Häkchen
   erscheint (DNS-Änderungen brauchen manchmal ein paar Minuten bis wenige
   Stunden, bis sie überall ankommen).
4. In Vercel → Project → **Settings** → **Environment Variables**:
   `NEXT_PUBLIC_SITE_URL` auf `https://kreationen.zehetleitner.ch` setzen
   (falls in Schritt 4 noch nicht geschehen), dann oben bei **Deployments**
   → neueste Version → **⋯** → **Redeploy**.
5. Zurück in Supabase → **Authentication** → **URL Configuration**:
   - **Site URL**: `https://kreationen.zehetleitner.ch`
   - **Redirect URLs**: `https://kreationen.zehetleitner.ch/auth/callback`
     hinzufügen (Button „Add URL"). Das ist wichtig, sonst funktioniert der
     Login-Link in der E-Mail nicht.

---

## Schritt 6 – Ausprobieren

1. Öffne eure Seite. Die Galerie ist noch leer – das ist normal.
2. Klicke auf **Anmelden**, gib `simon.zehetleitner@gmail.com` oder
   `samantha.zehetleitner@gmail.com` ein und öffne den Link, der per Mail
   kommt (schaut notfalls auch in den Spam-Ordner).
3. Nach der Anmeldung erscheint oben rechts ein **Admin**-Link. Dort:
   - unter **Foto hochladen** das erste Stück hochladen
   - unter **Warteschlange** freigeben, damit es auf der Seite erscheint
   - unter **Engerer Kreis** die E-Mail-Adressen der Familie/Freunde
     eintragen, die Bewertungen abgeben dürfen
4. Testet das Kontaktformular einmal selbst – die Nachricht sollte innerhalb
   weniger Sekunden bei `samantha.zehetleitner@gmail.com` ankommen (und ist
   zusätzlich immer unter **Admin → Nachrichten** einsehbar, auch falls die
   E-Mail mal nicht ankommt).

---

## Wenn etwas nicht klappt

- **Login-Link kommt nicht an:** Spam-Ordner prüfen; Supabase erlaubt in der
  Gratis-Stufe nur wenige E-Mails pro Stunde – bei einer Familienseite reicht
  das locker.
- **„Nicht autorisiert" nach Klick auf den Login-Link:** meist die Redirect-
  URL in Supabase (Schritt 5) – muss exakt `.../auth/callback` sein, mit der
  echten Adresse.
- **Kontaktformular speichert, aber die E-Mail kommt nicht an:** in Resend
  unter **Logs** nachschauen; am wahrscheinlichsten meldet sich das Konto
  nicht mit der Zieladresse an (siehe Schritt 3).
- **Bilder werden nicht angezeigt:** in Supabase unter **Storage** prüfen,
  ob der Bucket `photos` wirklich auf „Public" steht.

Bei allem anderen: einfach nochmal mit mir (Claude) hier im Chat melden,
gerne auch mit einem Screenshot der Fehlermeldung – dann schauen wir
gemeinsam weiter.
