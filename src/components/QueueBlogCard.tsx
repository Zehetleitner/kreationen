"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BlogPost } from "@/lib/types";

export default function QueueBlogCard({ post }: { post: BlogPost }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function act(action: "approve" | "reject") {
    if (action === "reject" && !confirm(`„${post.title}“ wirklich endgültig löschen?`)) return;
    setBusy(true);
    await fetch(`/api/admin/blog/${post.id}/${action}`, { method: "POST" });
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white p-4">
      <div>
        <p className="font-semibold text-ink">{post.title}</p>
        <p className="text-xs text-ink-soft">von {post.author_name}</p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => act("approve")}
          className="rounded-full bg-mint-dark px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
        >
          Veröffentlichen
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => act("reject")}
          className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold text-ink-soft disabled:opacity-60"
        >
          Löschen
        </button>
      </div>
    </div>
  );
}
