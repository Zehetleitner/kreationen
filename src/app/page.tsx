import { getApprovedPhotos, getCategories } from "@/lib/data";
import { readVisitorId } from "@/lib/visitor";
import CategoryFilter from "@/components/CategoryFilter";
import PhotoCard from "@/components/PhotoCard";

export default async function HomePage(props: PageProps<"/">) {
  const searchParams = await props.searchParams;
  const categorySlug =
    typeof searchParams.kategorie === "string" ? searchParams.kategorie : undefined;
  const giftOnly = searchParams.geschenke === "1";

  const [categories, visitorId] = await Promise.all([getCategories(), readVisitorId()]);
  const photos = await getApprovedPhotos({
    categorySlug,
    giftOnly,
    visitorId,
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <section className="mb-10 text-center">
        <h1 className="font-heading text-4xl leading-tight text-ink sm:text-5xl">
          Kreationen, mit Liebe genäht
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-ink-soft">
          Selbstgenähte Babysocken, Jäckchen, Hosen und Pullis – jedes Stück ein
          Unikat. Schaut euch um, liked eure Favoriten und lasst euch inspirieren.
        </p>
      </section>

      <div className="mb-8">
        <CategoryFilter categories={categories} activeSlug={categorySlug} giftOnly={giftOnly} />
      </div>

      {photos.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-white/60 px-6 py-16 text-center text-ink-soft">
          <p className="font-heading text-xl text-ink">Hier ist es noch leer</p>
          <p className="mt-2">
            {categorySlug || giftOnly
              ? "In dieser Auswahl ist gerade noch nichts dabei – schaut gerne bei „Alle“ vorbei."
              : "Bald erscheinen hier die ersten handgemachten Lieblingsstücke."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </div>
      )}
    </div>
  );
}
