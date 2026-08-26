import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentProfile } from "@/lib/auth";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const profile = await getCurrentProfile();

  if (!profile) redirect("/login");
  if (!profile.is_admin) redirect("/");

  return (
    <div className="mx-auto max-w-4xl px-5 py-8">
      <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-white p-2 text-sm font-semibold text-ink-soft card-shadow">
        <Link href="/admin" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Übersicht
        </Link>
        <Link href="/admin/upload" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Foto hochladen
        </Link>
        <Link href="/admin/queue" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Warteschlange
        </Link>
        <Link href="/admin/blog/new" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Blogbeitrag
        </Link>
        <Link href="/admin/nachrichten" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Nachrichten
        </Link>
        <Link href="/admin/kreis" className="rounded-full px-3 py-1.5 hover:bg-blush/10 hover:text-blush-dark">
          Engerer Kreis
        </Link>
      </div>
      {children}
    </div>
  );
}
