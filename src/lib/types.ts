export type Category = {
  id: string;
  slug: string;
  name: string;
  sort_order: number;
};

export type PhotoStatus = "pending" | "approved";

export type Photo = {
  id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  image_path: string;
  image_width: number | null;
  image_height: number | null;
  is_gift: boolean;
  status: PhotoStatus;
  uploaded_by: string | null;
  created_at: string;
  approved_at: string | null;
};

export type PhotoWithMeta = Photo & {
  category: Category | null;
  like_count: number;
  liked_by_me: boolean;
  review_count: number;
  average_rating: number | null;
};

export type Review = {
  id: string;
  photo_id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  created_at: string;
  reviewer_label: string;
};

export type BlogPostStatus = "pending" | "approved";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  content: string;
  cover_image_path: string | null;
  status: BlogPostStatus;
  author_name: string;
  created_at: string;
  published_at: string | null;
};

export type BlogComment = {
  id: string;
  blog_post_id: string;
  name: string;
  comment: string;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  email_sent: boolean;
  created_at: string;
};

export type Profile = {
  id: string;
  email: string | null;
  is_admin: boolean;
  is_reviewer: boolean;
};
