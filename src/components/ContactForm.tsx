"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className="rounded-2xl bg-mint/20 p-5 text-center text-ink">
        Danke für deine Nachricht! Samantha meldet sich bald bei dir zurück.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="email">
          Deine E-Mail-Adresse
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="message">
          Nachricht
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>
      {status === "error" && (
        <p className="text-sm text-red-600">
          Das hat leider nicht geklappt. Magst du es noch einmal versuchen?
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-1 self-start rounded-full bg-blush px-6 py-2.5 font-semibold text-white transition-colors hover:bg-blush-dark disabled:opacity-60"
      >
        {status === "sending" ? "Wird gesendet …" : "Nachricht senden"}
      </button>
    </form>
  );
}
