import { getPendingPhotos, getPendingBlogPosts } from "@/lib/data";
import QueuePhotoCard from "@/components/QueuePhotoCard";
import QueueBlogCard from "@/components/QueueBlogCard";

export default async function AdminQueuePage() {
  const [photos, posts] = await Promise.all([getPendingPhotos(), getPendingBlogPosts()]);

  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Warteschlange</h1>
      <p className="mt-1 text-ink-soft">Neue Inhalte erst prüfen, dann freigeben.</p>

      <section className="mt-6">
        <h2 className="font-heading text-xl text-ink">Fotos ({photos.length})</h2>
        {photos.length === 0 ? (
          <p className="mt-2 text-sm text-ink-soft">Keine Fotos warten gerade auf Freigabe.</p>
        ) : (
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {photos.map((photo) => (
              <QueuePhotoCard key={photo.id} photo={photo} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-heading text-xl text-ink">Blogbeiträge ({posts.length})</h2>
        {posts.length === 0 ? (
          <p className="mt-2 text-sm text-ink-soft">Keine Blogbeiträge warten gerade auf Freigabe.</p>
        ) : (
          <div className="mt-3 flex flex-col gap-3">
            {posts.map((post) => (
              <QueueBlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
