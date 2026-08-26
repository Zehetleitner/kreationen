"use client";

import { useState, type FormEvent } from "react";

export default function ReviewerCircleManager({ initialEmails }: { initialEmails: string[] }) {
  const [emails, setEmails] = useState(initialEmails);
  const [newEmail, setNewEmail] = useState("");
  const [busy, setBusy] = useState(false);

  async function addEmail(event: FormEvent) {
    event.preventDefault();
    if (!newEmail) return;
    setBusy(true);
    const res = await fetch("/api/admin/reviewers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newEmail, action: "add" }),
    });
    if (res.ok) {
      setEmails((list) => [newEmail, ...list.filter((e) => e !== newEmail)]);
      setNewEmail("");
    }
    setBusy(false);
  }

  async function removeEmail(email: string) {
    setBusy(true);
    const res = await fetch("/api/admin/reviewers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, action: "remove" }),
    });
    if (res.ok) {
      setEmails((list) => list.filter((e) => e !== email));
    }
    setBusy(false);
  }

  return (
    <div>
      <form onSubmit={addEmail} className="flex flex-wrap gap-2">
        <input
          type="email"
          required
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
          placeholder="oma@beispiel.de"
          className="flex-1 rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
        <button
          type="submit"
          disabled={busy}
          className="rounded-full bg-blush px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blush-dark disabled:opacity-60"
        >
          Hinzufügen
        </button>
      </form>

      <ul className="mt-5 flex flex-col gap-2">
        {emails.length === 0 && (
          <li className="text-sm text-ink-soft">Noch niemand im engeren Kreis.</li>
        )}
        {emails.map((email) => (
          <li
            key={email}
            className="flex items-center justify-between rounded-xl border border-border px-4 py-2.5"
          >
            <span className="text-sm text-ink">{email}</span>
            <button
              type="button"
              disabled={busy}
              onClick={() => removeEmail(email)}
              className="text-xs font-semibold text-ink-soft hover:text-red-600 disabled:opacity-60"
            >
              Entfernen
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
