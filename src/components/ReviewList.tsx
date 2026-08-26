import type { Review } from "@/lib/types";

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return <p className="text-sm text-ink-soft">Noch keine Bewertungen – sei die erste Person!</p>;
  }

  return (
    <ul className="flex flex-col gap-3">
      {reviews.map((review) => (
        <li key={review.id} className="rounded-2xl border border-border bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-ink">{review.reviewer_label}</span>
            <span aria-label={`${review.rating} von 5 Sternen`}>
              {"⭐".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </span>
          </div>
          {review.comment && <p className="mt-1.5 text-sm text-ink-soft">{review.comment}</p>}
        </li>
      ))}
    </ul>
  );
}
