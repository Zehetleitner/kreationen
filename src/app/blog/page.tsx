import Link from "next/link";
import Image from "next/image";
import { getApprovedBlogPosts } from "@/lib/data";
import { publicImageUrl } from "@/lib/images";

function excerpt(content: string, length = 160): string {
  const plain = content.replace(/\s+/g, " ").trim();
  return plain.length > length ? `${plain.slice(0, length).trim()}…` : plain;
}

export default async function BlogPage() {
  const posts = await getApprovedBlogPosts();

  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <h1 className="font-heading text-4xl text-ink">Der Blog</h1>
      <p className="mt-2 text-ink-soft">
        Geschichten rund ums Nähen, neue Ideen und Erfahrungen von euch.
      </p>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-border bg-white/60 px-6 py-16 text-center text-ink-soft">
          Der erste Blogbeitrag kommt bald.
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-6">
          {posts.map((post) => {
            const cover = publicImageUrl(post.cover_image_path);
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="flex gap-4 overflow-hidden rounded-3xl border border-border bg-white p-4 card-shadow transition-transform hover:-translate-y-0.5"
              >
                {cover && (
                  <div className="relative hidden h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-mint/10 sm:block">
                    <Image src={cover} alt="" fill className="object-cover" />
                  </div>
                )}
                <div>
                  <h2 className="font-heading text-xl text-ink">{post.title}</h2>
                  <p className="mt-1 text-sm text-ink-soft">{excerpt(post.content)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
