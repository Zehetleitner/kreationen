"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { resizeImageFile } from "@/lib/resizeImage";

export default function BlogPostForm() {
  const router = useRouter();
  const coverInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState("");
  const [authorName, setAuthorName] = useState("Samantha");
  const [content, setContent] = useState("");
  const [publishNow, setPublishNow] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const formData = new FormData();
      formData.set("title", title);
      formData.set("content", content);
      formData.set("authorName", authorName);
      formData.set("publishNow", String(publishNow));

      const coverFile = coverInputRef.current?.files?.[0];
      if (coverFile) {
        const { blob } = await resizeImageFile(coverFile);
        formData.set("cover", blob, "titelbild.jpg");
      }

      const res = await fetch("/api/admin/blog", { method: "POST", body: formData });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Fehler beim Speichern.");
      }

      setTitle("");
      setContent("");
      setPublishNow(false);
      if (coverInputRef.current) coverInputRef.current.value = "";
      setStatus("idle");
      router.push("/admin/queue");
      router.refresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Fehler beim Speichern.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="title">
          Titel
        </label>
        <input
          id="title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="authorName">
          Autorin / Autor
        </label>
        <input
          id="authorName"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="cover">
          Titelbild (optional)
        </label>
        <input ref={coverInputRef} id="cover" type="file" accept="image/*" className="mt-1 block text-sm" />
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="content">
          Text
        </label>
        <textarea
          id="content"
          required
          rows={10}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Neue Absätze einfach mit einer Leerzeile trennen."
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>

      <label className="flex items-center gap-2 text-sm font-semibold text-ink">
        <input
          type="checkbox"
          checked={publishNow}
          onChange={(e) => setPublishNow(e.target.checked)}
        />
        Sofort veröffentlichen (sonst: in Warteschlange zur Prüfung)
      </label>

      {status === "error" && <p className="text-sm text-red-600">{errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start rounded-full bg-blush px-6 py-2.5 font-semibold text-white transition-colors hover:bg-blush-dark disabled:opacity-60"
      >
        {status === "sending" ? "Wird gespeichert …" : "Beitrag speichern"}
      </button>
    </form>
  );
}
