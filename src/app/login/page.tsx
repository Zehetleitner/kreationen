import { getCurrentProfile } from "@/lib/auth";
import LoginForm from "@/components/LoginForm";
import LogoutButton from "@/components/LogoutButton";

export default async function LoginPage() {
  const profile = await getCurrentProfile();

  return (
    <div className="mx-auto max-w-md px-5 py-16">
      <h1 className="text-center font-heading text-3xl text-ink">Anmelden</h1>

      {profile ? (
        <div className="mt-6 rounded-3xl border border-border bg-white p-6 text-center card-shadow">
          <p className="text-ink-soft">
            Angemeldet als <span className="font-semibold text-ink">{profile.email}</span>
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            {profile.is_reviewer
              ? "Du gehörst zum engeren Kreis und kannst Fotos bewerten. ⭐"
              : "Dieser Account gehört noch nicht zum engeren Kreis für Bewertungen – bei Interesse einfach bei Samantha oder Simon melden."}
          </p>
          <div className="mt-4">
            <LogoutButton />
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-border bg-white p-6 card-shadow">
          <p className="mb-4 text-center text-sm text-ink-soft">
            Gib deine E-Mail-Adresse ein – du bekommst einen Login-Link zugeschickt, ganz ohne
            Passwort.
          </p>
          <LoginForm />
        </div>
      )}
    </div>
  );
}
