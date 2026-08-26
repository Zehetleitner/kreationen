"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function BlogCommentForm({ postId }: { postId: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, name, comment }),
      });
      if (!res.ok) throw new Error("failed");
      setComment("");
      setStatus("idle");
      router.refresh();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-2xl bg-mint/10 p-4">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Dein Name"
        required
        maxLength={80}
        className="rounded-xl border border-border px-3 py-2 outline-none focus:border-blush"
      />
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Deine Erfahrung, Idee oder ein liebes Wort …"
        required
        rows={3}
        className="rounded-xl border border-border px-3 py-2 outline-none focus:border-blush"
      />
      {status === "error" && (
        <p className="text-sm text-red-600">Konnte nicht gespeichert werden – nochmal versuchen?</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-full bg-blush px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blush-dark disabled:opacity-60"
      >
        {status === "sending" ? "Wird gespeichert …" : "Kommentar abschicken"}
      </button>
    </form>
  );
}
