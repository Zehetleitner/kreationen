import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";
import MobileNavToggle from "@/components/MobileNavToggle";

export default async function Nav() {
  const profile = await getCurrentProfile();

  const links = (
    <>
      <Link href="/" className="hover:text-blush-dark transition-colors">
        Galerie
      </Link>
      <Link href="/blog" className="hover:text-blush-dark transition-colors">
        Blog
      </Link>
      <Link href="/kontakt" className="hover:text-blush-dark transition-colors">
        Kontakt
      </Link>
      {profile?.is_admin && (
        <Link href="/admin" className="hover:text-blush-dark transition-colors">
          Admin
        </Link>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-30 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-heading text-xl text-ink">
          <span aria-hidden className="text-2xl">
            🧶
          </span>
          Kreationen
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-soft md:flex">
          {links}
          {profile ? (
            <Link
              href="/login"
              className="rounded-full bg-mint/40 px-4 py-1.5 text-ink hover:bg-mint/60 transition-colors"
            >
              {profile.email?.split("@")[0]}
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-blush px-4 py-1.5 text-white hover:bg-blush-dark transition-colors"
            >
              Anmelden
            </Link>
          )}
        </nav>

        <MobileNavToggle
          isLoggedIn={Boolean(profile)}
          isAdmin={Boolean(profile?.is_admin)}
          userLabel={profile?.email?.split("@")[0]}
        />
      </div>
      <div className="stitch-divider" />
    </header>
  );
}
