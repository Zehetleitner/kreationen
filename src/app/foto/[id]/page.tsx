import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPhotoById, getReviewsForPhoto } from "@/lib/data";
import { readVisitorId } from "@/lib/visitor";
import { getCurrentProfile } from "@/lib/auth";
import { publicImageUrl } from "@/lib/images";
import { env } from "@/lib/env";
import LikeButton from "@/components/LikeButton";
import ShareButton from "@/components/ShareButton";
import ReviewForm from "@/components/ReviewForm";
import ReviewList from "@/components/ReviewList";

export default async function PhotoPage(props: PageProps<"/foto/[id]">) {
  const { id } = await props.params;
  const [visitorId, profile] = await Promise.all([readVisitorId(), getCurrentProfile()]);
  const photo = await getPhotoById(id, visitorId);

  if (!photo || photo.status !== "approved") {
    notFound();
  }

  const reviews = await getReviewsForPhoto(photo.id);
  const src = publicImageUrl(photo.image_path);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Link href="/" className="text-sm font-semibold text-ink-soft hover:text-blush-dark">
        ← Zurück zur Galerie
      </Link>

      <div className="mt-4 overflow-hidden rounded-3xl border border-border bg-white card-shadow">
        <div className="relative aspect-[4/5] w-full bg-mint/10 sm:aspect-[16/10]">
          {src && (
            <Image
              src={src}
              alt={photo.title}
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
              priority
            />
          )}
          {photo.is_gift && (
            <span className="absolute left-4 top-4 rounded-full bg-butter px-3 py-1 text-xs font-bold text-ink shadow">
              🎁 Geschenkidee
            </span>
          )}
        </div>

        <div className="flex flex-col gap-3 p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="font-heading text-2xl text-ink">{photo.title}</h1>
              {photo.category && (
                <span className="text-xs font-semibold uppercase tracking-wide text-mint-dark">
                  {photo.category.name}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <LikeButton
                photoId={photo.id}
                initialCount={photo.like_count}
                initialLiked={photo.liked_by_me}
              />
              <ShareButton title={photo.title} url={`${env.siteUrl}/foto/${photo.id}`} />
            </div>
          </div>

          {photo.description && <p className="text-ink-soft">{photo.description}</p>}
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-heading text-xl text-ink">Bewertungen aus dem engeren Kreis</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Diese Funktion ist ein kleines Extra für Familie und enge Freunde.
        </p>

        <div className="mt-4">
          {profile?.is_reviewer ? (
            <ReviewForm photoId={photo.id} />
          ) : profile ? (
            <p className="rounded-2xl bg-mint/10 p-4 text-sm text-ink-soft">
              Dieser Account gehört noch nicht zum engeren Kreis für Bewertungen.
            </p>
          ) : (
            <p className="rounded-2xl bg-mint/10 p-4 text-sm text-ink-soft">
              <Link href="/login" className="font-semibold text-blush-dark hover:underline">
                Anmelden
              </Link>{" "}
              um eine Bewertung zu hinterlassen.
            </p>
          )}
        </div>

        <div className="mt-5">
          <ReviewList reviews={reviews} />
        </div>
      </section>
    </div>
  );
}
