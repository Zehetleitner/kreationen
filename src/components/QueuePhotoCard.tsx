"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { publicImageUrl } from "@/lib/images";
import type { PhotoWithMeta } from "@/lib/types";

export default function QueuePhotoCard({ photo }: { photo: PhotoWithMeta }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const src = publicImageUrl(photo.image_path);

  async function act(action: "approve" | "reject") {
    if (action === "reject" && !confirm(`„${photo.title}“ wirklich endgültig löschen?`)) return;
    setBusy(true);
    await fetch(`/api/admin/photos/${photo.id}/${action}`, { method: "POST" });
    router.refresh();
  }

  return (
    <div className="flex gap-3 rounded-2xl border border-border bg-white p-3">
      {src && (
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-mint/10">
          <Image src={src} alt={photo.title} fill className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="font-semibold text-ink">{photo.title}</p>
          <p className="text-xs text-ink-soft">{photo.category?.name ?? "Ohne Kategorie"}</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => act("approve")}
            className="rounded-full bg-mint-dark px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          >
            Freigeben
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
    </div>
  );
}
