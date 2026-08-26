import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-cream">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-5 py-8 text-center text-sm text-ink-soft">
        <p className="font-heading text-base text-ink">🧶 Kreationen</p>
        <p>Handgemachte Babykleidung mit Liebe genäht.</p>
        <div className="flex gap-4 pt-2">
          <Link href="/" className="hover:text-blush-dark">
            Galerie
          </Link>
          <Link href="/blog" className="hover:text-blush-dark">
            Blog
          </Link>
          <Link href="/kontakt" className="hover:text-blush-dark">
            Kontakt
          </Link>
        </div>
      </div>
    </footer>
  );
}
