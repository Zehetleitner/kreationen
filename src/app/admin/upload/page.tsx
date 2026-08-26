import { getCategories } from "@/lib/data";
import PhotoUploadForm from "@/components/PhotoUploadForm";

export default async function AdminUploadPage() {
  const categories = await getCategories();

  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Foto hochladen</h1>
      <p className="mt-1 text-ink-soft">
        Bilder werden automatisch in der richtigen Größe gespeichert – einfach das Originalfoto
        vom Handy oder Computer auswählen.
      </p>
      <div className="mt-6 rounded-3xl border border-border bg-white p-6 card-shadow">
        <PhotoUploadForm categories={categories} />
      </div>
    </div>
  );
}
