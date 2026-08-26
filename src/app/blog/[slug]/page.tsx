import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getCommentsForPost } from "@/lib/data";
import { publicImageUrl } from "@/lib/images";
import BlogCommentForm from "@/components/BlogCommentForm";

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getBlogPostBySlug(slug);

  if (!post || post.status !== "approved") {
    notFound();
  }

  const comments = await getCommentsForPost(post.id);
  const cover = publicImageUrl(post.cover_image_path);
  const paragraphs = post.content.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <Link href="/blog" className="text-sm font-semibold text-ink-soft hover:text-blush-dark">
        ← Zurück zum Blog
      </Link>

      <article className="mt-4">
        {cover && (
          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-3xl bg-mint/10">
            <Image src={cover} alt="" fill className="object-cover" />
          </div>
        )}
        <h1 className="font-heading text-3xl text-ink">{post.title}</h1>
        <p className="mt-1 text-sm text-ink-soft">von {post.author_name}</p>

        <div className="prose-content mt-6 flex flex-col gap-4 text-ink-soft">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="mt-10">
        <h2 className="font-heading text-xl text-ink">Kommentare</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Teilt gerne eure eigene Erfahrung oder kreative Ideen dazu.
        </p>

        <ul className="mt-4 flex flex-col gap-3">
          {comments.length === 0 && (
            <li className="text-sm text-ink-soft">Noch keine Kommentare – macht den Anfang!</li>
          )}
          {comments.map((comment) => (
            <li key={comment.id} className="rounded-2xl border border-border bg-white p-4">
              <span className="font-semibold text-ink">{comment.name}</span>
              <p className="mt-1 text-sm text-ink-soft">{comment.comment}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5">
          <BlogCommentForm postId={post.id} />
        </div>
      </section>
    </div>
  );
}
