import Link from "next/link";
import { getPendingPhotos, getPendingBlogPosts, getContactMessages } from "@/lib/data";

export default async function AdminHomePage() {
  const [pendingPhotos, pendingPosts, messages] = await Promise.all([
    getPendingPhotos(),
    getPendingBlogPosts(),
    getContactMessages(),
  ]);
  const unreadCount = messages.filter((m) => !m.read).length;

  const cards = [
    {
      href: "/admin/queue",
      label: "Fotos zur Prüfung",
      value: pendingPhotos.length,
      hint: "warten auf Freigabe",
    },
    {
      href: "/admin/queue",
      label: "Blogbeiträge zur Prüfung",
      value: pendingPosts.length,
      hint: "warten auf Freigabe",
    },
    {
      href: "/admin/nachrichten",
      label: "Ungelesene Nachrichten",
      value: unreadCount,
      hint: "aus dem Kontaktformular",
    },
  ];

  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Admin-Übersicht</h1>
      <p className="mt-1 text-ink-soft">Hallo ihr zwei! Hier behaltet ihr alles im Blick.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-3xl border border-border bg-white p-5 card-shadow transition-transform hover:-translate-y-0.5"
          >
            <p className="text-3xl font-heading text-blush-dark">{card.value}</p>
            <p className="mt-1 font-semibold text-ink">{card.label}</p>
            <p className="text-sm text-ink-soft">{card.hint}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
