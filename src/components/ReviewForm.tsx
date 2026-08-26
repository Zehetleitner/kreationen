"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function ReviewForm({ photoId }: { photoId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photoId, rating, comment }),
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
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setRating(value)}
            aria-label={`${value} Sterne`}
            className="text-2xl leading-none"
          >
            {value <= rating ? "⭐" : "☆"}
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Was gefällt dir besonders? (optional)"
        rows={3}
        className="rounded-xl border border-border px-3 py-2 outline-none focus:border-blush"
      />
      {status === "error" && (
        <p className="text-sm text-red-600">Konnte nicht gespeichert werden – nochmal versuchen?</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-full bg-mint-dark px-5 py-2 text-sm font-semibold text-white transition-colors hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Wird gespeichert …" : "Bewertung abschicken"}
      </button>
    </form>
  );
}
