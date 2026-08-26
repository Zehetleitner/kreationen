"use client";

import { useState, useTransition } from "react";

export default function LikeButton({
  photoId,
  initialCount,
  initialLiked,
}: {
  photoId: string;
  initialCount: number;
  initialLiked: boolean;
}) {
  const [count, setCount] = useState(initialCount);
  const [liked, setLiked] = useState(initialLiked);
  const [pop, setPop] = useState(false);
  const [isPending, startTransition] = useTransition();

  function toggleLike() {
    if (isPending) return;
    const next = !liked;
    setLiked(next);
    setCount((c) => c + (next ? 1 : -1));
    if (next) {
      setPop(true);
      setTimeout(() => setPop(false), 400);
    }

    startTransition(async () => {
      try {
        const res = await fetch("/api/like", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ photoId }),
        });
        if (!res.ok) throw new Error("failed");
        const data = await res.json();
        setLiked(data.liked);
        setCount(data.count);
      } catch {
        // Bei einem Fehler den optimistischen Stand rückgängig machen.
        setLiked(!next);
        setCount((c) => c - (next ? 1 : -1));
      }
    });
  }

  return (
    <button
      type="button"
      onClick={toggleLike}
      aria-pressed={liked}
      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${
        liked
          ? "border-blush bg-blush/15 text-blush-dark"
          : "border-border bg-white text-ink-soft hover:border-blush/50"
      }`}
    >
      <span className={pop ? "like-pop inline-block" : "inline-block"} aria-hidden>
        {liked ? "❤️" : "🤍"}
      </span>
      {count}
    </button>
  );
}
