"use client";

export default function LogoutButton() {
  return (
    <form action="/api/auth/logout" method="post">
      <button
        type="submit"
        className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-blush hover:text-blush-dark"
      >
        Abmelden
      </button>
    </form>
  );
}
