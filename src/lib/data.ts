import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { DEMO_MODE } from "@/lib/demoMode";
import * as demo from "@/lib/demoData";
import type {
  BlogComment,
  BlogPost,
  Category,
  ContactMessage,
  Photo,
  PhotoWithMeta,
  Review,
} from "@/lib/types";

export async function getCategories(): Promise<Category[]> {
  if (DEMO_MODE) return demo.demoCategories;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, name, sort_order")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

async function attachMeta(
  photos: Photo[],
  categories: Category[],
  visitorId: string | null
): Promise<PhotoWithMeta[]> {
  if (photos.length === 0) return [];
  const supabase = createAdminClient();
  const photoIds = photos.map((p) => p.id);

  const [{ data: likes }, { data: reviews }] = await Promise.all([
    supabase.from("likes").select("photo_id, visitor_id").in("photo_id", photoIds),
    supabase.from("reviews").select("photo_id, rating").in("photo_id", photoIds),
  ]);

  const categoryById = new Map(categories.map((c) => [c.id, c]));

  const likesByPhoto = new Map<string, { count: number; likedByMe: boolean }>();
  for (const like of likes ?? []) {
    const entry = likesByPhoto.get(like.photo_id) ?? { count: 0, likedByMe: false };
    entry.count += 1;
    if (visitorId && like.visitor_id === visitorId) entry.likedByMe = true;
    likesByPhoto.set(like.photo_id, entry);
  }

  const reviewsByPhoto = new Map<string, { count: number; sum: number }>();
  for (const review of reviews ?? []) {
    const entry = reviewsByPhoto.get(review.photo_id) ?? { count: 0, sum: 0 };
    entry.count += 1;
    entry.sum += review.rating;
    reviewsByPhoto.set(review.photo_id, entry);
  }

  return photos.map((photo) => {
    const likeInfo = likesByPhoto.get(photo.id) ?? { count: 0, likedByMe: false };
    const reviewInfo = reviewsByPhoto.get(photo.id);
    return {
      ...photo,
      category: photo.category_id ? categoryById.get(photo.category_id) ?? null : null,
      like_count: likeInfo.count,
      liked_by_me: likeInfo.likedByMe,
      review_count: reviewInfo?.count ?? 0,
      average_rating: reviewInfo && reviewInfo.count > 0 ? reviewInfo.sum / reviewInfo.count : null,
    };
  });
}

export async function getApprovedPhotos(options: {
  categorySlug?: string;
  giftOnly?: boolean;
  visitorId?: string | null;
}): Promise<PhotoWithMeta[]> {
  if (DEMO_MODE) {
    return demo.demoPhotos.filter((p) => {
      if (options.categorySlug && p.category?.slug !== options.categorySlug) return false;
      if (options.giftOnly && !p.is_gift) return false;
      return true;
    });
  }
  const supabase = createAdminClient();
  const categories = await getCategories();

  let query = supabase
    .from("photos")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (options.categorySlug) {
    const category = categories.find((c) => c.slug === options.categorySlug);
    if (!category) return [];
    query = query.eq("category_id", category.id);
  }
  if (options.giftOnly) {
    query = query.eq("is_gift", true);
  }

  const { data, error } = await query;
  if (error) throw error;
  return attachMeta(data ?? [], categories, options.visitorId ?? null);
}

export async function getPhotoById(
  id: string,
  visitorId: string | null
): Promise<PhotoWithMeta | null> {
  if (DEMO_MODE) {
    return [...demo.demoPhotos, ...demo.demoPendingPhotos].find((p) => p.id === id) ?? null;
  }
  const supabase = createAdminClient();
  const categories = await getCategories();
  const { data, error } = await supabase.from("photos").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const [withMeta] = await attachMeta([data], categories, visitorId);
  return withMeta;
}

export async function getPendingPhotos(): Promise<PhotoWithMeta[]> {
  if (DEMO_MODE) return demo.demoPendingPhotos;
  const supabase = createAdminClient();
  const categories = await getCategories();
  const { data, error } = await supabase
    .from("photos")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return attachMeta(data ?? [], categories, null);
}

export async function getReviewsForPhoto(photoId: string): Promise<Review[]> {
  if (DEMO_MODE) return demo.demoReviewsByPhoto[photoId] ?? [];
  const supabase = createAdminClient();
  const { data: reviews, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("photo_id", photoId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  if (!reviews || reviews.length === 0) return [];

  const userIds = [...new Set(reviews.map((r) => r.user_id))];
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, email")
    .in("id", userIds);
  const labelById = new Map(
    (profiles ?? []).map((p) => [p.id, labelFromEmail(p.email)])
  );

  return reviews.map((r) => ({ ...r, reviewer_label: labelById.get(r.user_id) ?? "Aus dem Kreis" }));
}

function labelFromEmail(email: string | null): string {
  if (!email) return "Aus dem Kreis";
  const namePart = email.split("@")[0];
  return namePart.charAt(0).toUpperCase() + namePart.slice(1);
}

export async function getApprovedBlogPosts(): Promise<BlogPost[]> {
  if (DEMO_MODE) return demo.demoBlogPosts;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "approved")
    .order("published_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  if (DEMO_MODE) {
    return [...demo.demoBlogPosts, ...demo.demoPendingBlogPosts].find((p) => p.slug === slug) ?? null;
  }
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) throw error;
  return data ?? null;
}

export async function getPendingBlogPosts(): Promise<BlogPost[]> {
  if (DEMO_MODE) return demo.demoPendingBlogPosts;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getCommentsForPost(postId: string): Promise<BlogComment[]> {
  if (DEMO_MODE) return demo.demoComments[postId] ?? [];
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("blog_comments")
    .select("*")
    .eq("blog_post_id", postId)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (DEMO_MODE) return demo.demoContactMessages;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function getAllowedReviewerEmails(): Promise<string[]> {
  if (DEMO_MODE) return demo.demoReviewerEmails;
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("allowed_reviewer_emails")
    .select("email")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((row) => row.email);
}
