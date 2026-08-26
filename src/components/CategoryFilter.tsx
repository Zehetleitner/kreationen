import Link from "next/link";
import type { Category } from "@/lib/types";

export default function CategoryFilter({
  categories,
  activeSlug,
  giftOnly,
}: {
  categories: Category[];
  activeSlug?: string;
  giftOnly: boolean;
}) {
  function hrefFor(nextSlug?: string, nextGift?: boolean) {
    const params = new URLSearchParams();
    if (nextSlug) params.set("kategorie", nextSlug);
    if (nextGift) params.set("geschenke", "1");
    const query = params.toString();
    return query ? `/?${query}` : "/";
  }

  const chipBase =
    "rounded-full border px-4 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors";

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Link
        href={hrefFor(undefined, giftOnly)}
        className={`${chipBase} ${
          !activeSlug ? "border-blush bg-blush text-white" : "border-border bg-white text-ink-soft hover:border-blush/50"
        }`}
      >
        Alle
      </Link>
      {categories.map((category) => (
        <Link
          key={category.id}
          href={hrefFor(category.slug, giftOnly)}
          className={`${chipBase} ${
            activeSlug === category.slug
              ? "border-blush bg-blush text-white"
              : "border-border bg-white text-ink-soft hover:border-blush/50"
          }`}
        >
          {category.name}
        </Link>
      ))}
      <span className="mx-1 h-6 w-px bg-border" aria-hidden />
      <Link
        href={hrefFor(activeSlug, !giftOnly)}
        className={`${chipBase} ${
          giftOnly
            ? "border-butter-dark bg-butter text-ink"
            : "border-border bg-white text-ink-soft hover:border-butter-dark/60"
        }`}
      >
        🎁 Nur Geschenkideen
      </Link>
    </div>
  );
}
