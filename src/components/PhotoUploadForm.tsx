"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { resizeImageFile } from "@/lib/resizeImage";
import type { Category } from "@/lib/types";

export default function PhotoUploadForm({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState(categories[0]?.id ?? "");
  const [isGift, setIsGift] = useState(false);
  const [publishNow, setPublishNow] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function handleFileChange() {
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setPreview(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      setErrorMessage("Bitte zuerst ein Foto auswählen.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const { blob, width, height } = await resizeImageFile(file);

      const formData = new FormData();
      formData.set("image", blob, "foto.jpg");
      formData.set("title", title);
      formData.set("description", description);
      formData.set("categoryId", categoryId);
      formData.set("isGift", String(isGift));
      formData.set("publishNow", String(publishNow));
      formData.set("width", String(width));
      formData.set("height", String(height));

      const res = await fetch("/api/admin/photos", { method: "POST", body: formData });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Fehler beim Hochladen.");
      }

      setTitle("");
      setDescription("");
      setIsGift(false);
      setPublishNow(false);
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      setStatus("idle");
      router.push("/admin/queue");
      router.refresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Fehler beim Hochladen.");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="image">
          Foto
        </label>
        <input
          ref={fileInputRef}
          id="image"
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          className="mt-1 block w-full text-sm"
        />
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={preview}
            alt="Vorschau"
            className="mt-3 max-h-64 rounded-2xl border border-border object-contain"
          />
        )}
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="title">
          Titel
        </label>
        <input
          id="title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="z. B. Wollsöckchen in Rosa"
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="description">
          Beschreibung (optional)
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-ink" htmlFor="category">
          Kategorie
        </label>
        <select
          id="category"
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="mt-1 w-full rounded-xl border border-border px-4 py-2.5 outline-none focus:border-blush"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <label className="flex items-center gap-2 text-sm font-semibold text-ink">
        <input type="checkbox" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} />
        🎁 Als Geschenkidee markieren
      </label>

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
        {status === "sending" ? "Wird hochgeladen …" : "Foto speichern"}
      </button>
    </form>
  );
}
