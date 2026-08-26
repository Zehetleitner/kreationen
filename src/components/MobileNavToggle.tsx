"use client";

import { useState } from "react";
import Link from "next/link";

export default function MobileNavToggle({
  isLoggedIn,
  isAdmin,
  userLabel,
}: {
  isLoggedIn: boolean;
  isAdmin: boolean;
  userLabel?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menü öffnen"
        aria-expanded={open}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full hover:bg-blush/10"
      >
        <span className="block h-0.5 w-5 rounded bg-ink" />
        <span className="block h-0.5 w-5 rounded bg-ink" />
        <span className="block h-0.5 w-5 rounded bg-ink" />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-border bg-cream px-5 py-4 text-sm font-medium text-ink-soft">
          <Link href="/" onClick={() => setOpen(false)} className="py-2">
            Galerie
          </Link>
          <Link href="/blog" onClick={() => setOpen(false)} className="py-2">
            Blog
          </Link>
          <Link href="/kontakt" onClick={() => setOpen(false)} className="py-2">
            Kontakt
          </Link>
          {isAdmin && (
            <Link href="/admin" onClick={() => setOpen(false)} className="py-2">
              Admin
            </Link>
          )}
          <Link href="/login" onClick={() => setOpen(false)} className="py-2 text-blush-dark">
            {isLoggedIn ? userLabel : "Anmelden"}
          </Link>
        </div>
      )}
    </div>
  );
}
