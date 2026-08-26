"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ContactMessage } from "@/lib/types";

export default function MessageRow({ message }: { message: ContactMessage }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function toggleRead() {
    setBusy(true);
    await fetch(`/api/admin/messages/${message.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !message.read }),
    });
    router.refresh();
  }

  const date = new Date(message.created_at).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={`rounded-2xl border p-4 ${
        message.read ? "border-border bg-white" : "border-blush bg-blush/5"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-semibold text-ink">
            {message.name} <span className="font-normal text-ink-soft">· {message.email}</span>
          </p>
          <p className="text-xs text-ink-faint">{date}</p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={toggleRead}
          className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-ink-soft disabled:opacity-60"
        >
          {message.read ? "Als ungelesen markieren" : "Als gelesen markieren"}
        </button>
      </div>
      <p className="mt-2 whitespace-pre-wrap text-sm text-ink-soft">{message.message}</p>
      {!message.email_sent && (
        <p className="mt-2 text-xs text-butter-dark">
          Hinweis: Die E-Mail-Benachrichtigung ist hierfür nicht angekommen – die Nachricht ist
          aber sicher gespeichert.
        </p>
      )}
    </div>
  );
}
