"use client";

import { useState, type FormEvent } from "react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="rounded-2xl bg-mint/20 p-4 text-center text-ink">
        Fast geschafft! Schau in dein Postfach ({email}) und klick auf den Login-Link.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="text-sm font-semibold text-ink" htmlFor="email">
        E-Mail-Adresse
      </label>
      <input
        id="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="du@beispiel.de"
        className="rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
      />
      {status === "error" && (
        <p className="text-sm text-red-600">
          Das hat leider nicht geklappt. Magst du es noch einmal versuchen?
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 rounded-full bg-blush px-5 py-2.5 font-semibold text-white transition-colors hover:bg-blush-dark disabled:opacity-60"
      >
        {status === "sending" ? "Wird verschickt …" : "Login-Link senden"}
      </button>
    </form>
  );
}
