import BlogPostForm from "@/components/BlogPostForm";

export default function AdminNewBlogPostPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl text-ink">Neuer Blogbeitrag</h1>
      <p className="mt-1 text-ink-soft">Erzähl von einem Projekt, einer Idee oder einer Geschichte.</p>
      <div className="mt-6 rounded-3xl border border-border bg-white p-6 card-shadow">
        <BlogPostForm />
      </div>
    </div>
  );
}
