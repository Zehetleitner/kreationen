import Image from "next/image";
import Link from "next/link";
import LikeButton from "@/components/LikeButton";
import { publicImageUrl } from "@/lib/images";
import type { PhotoWithMeta } from "@/lib/types";

export default function PhotoCard({ photo }: { photo: PhotoWithMeta }) {
  const src = publicImageUrl(photo.image_path);

  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card card-shadow">
      <Link href={`/foto/${photo.id}`} className="relative block aspect-[4/5] overflow-hidden bg-mint/10">
        {src && (
          <Image
            src={src}
            alt={photo.title}
            fill
            sizes="(min-width: 768px) 320px, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {photo.is_gift && (
          <span className="absolute left-3 top-3 rounded-full bg-butter px-3 py-1 text-xs font-bold text-ink shadow">
            🎁 Geschenkidee
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/foto/${photo.id}`} className="font-heading text-lg leading-snug text-ink hover:text-blush-dark">
          {photo.title}
        </Link>
        {photo.category && (
          <span className="text-xs font-semibold uppercase tracking-wide text-mint-dark">
            {photo.category.name}
          </span>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <LikeButton
            photoId={photo.id}
            initialCount={photo.like_count}
            initialLiked={photo.liked_by_me}
          />
          {photo.review_count > 0 && (
            <span className="text-sm text-ink-soft">
              ⭐ {photo.average_rating?.toFixed(1)} ({photo.review_count})
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
