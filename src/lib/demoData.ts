import type {
  BlogComment,
  BlogPost,
  Category,
  ContactMessage,
  PhotoWithMeta,
  Review,
} from "@/lib/types";

export const demoCategories: Category[] = [
  { id: "cat-socken", slug: "socken", name: "Socken", sort_order: 1 },
  { id: "cat-jacken", slug: "jacken", name: "Jacken", sort_order: 2 },
  { id: "cat-hosen", slug: "hosen", name: "Hosen", sort_order: 3 },
  { id: "cat-pullis", slug: "pullis", name: "Pullis", sort_order: 4 },
  { id: "cat-sonstiges", slug: "sonstiges", name: "Sonstiges", sort_order: 5 },
];

function byCategory(slug: string): Category {
  return demoCategories.find((c) => c.slug === slug)!;
}

export const demoPhotos: PhotoWithMeta[] = [
  {
    id: "demo-1",
    category_id: "cat-socken",
    title: "Wollsöckchen in Rosa",
    description: "Kuschelweiche Merinowolle, perfekt für die ersten kalten Tage.",
    image_path: "/demo/socken.svg",
    image_width: 600,
    image_height: 750,
    is_gift: true,
    status: "approved",
    uploaded_by: null,
    created_at: new Date("2026-08-10").toISOString(),
    approved_at: new Date("2026-08-10").toISOString(),
    category: byCategory("socken"),
    like_count: 14,
    liked_by_me: false,
    review_count: 2,
    average_rating: 5,
  },
  {
    id: "demo-2",
    category_id: "cat-jacken",
    title: "Senfgelbes Jäckchen",
    description: "Mit Holzknöpfen und weichem Innenfutter, Größe 62.",
    image_path: "/demo/jacke.svg",
    image_width: 600,
    image_height: 750,
    is_gift: false,
    status: "approved",
    uploaded_by: null,
    created_at: new Date("2026-08-08").toISOString(),
    approved_at: new Date("2026-08-08").toISOString(),
    category: byCategory("jacken"),
    like_count: 9,
    liked_by_me: true,
    review_count: 1,
    average_rating: 4,
  },
  {
    id: "demo-3",
    category_id: "cat-hosen",
    title: "Latzhose Apricot",
    description: "Elastischer Bund, wächst gut mit.",
    image_path: "/demo/hose.svg",
    image_width: 600,
    image_height: 750,
    is_gift: true,
    status: "approved",
    uploaded_by: null,
    created_at: new Date("2026-08-05").toISOString(),
    approved_at: new Date("2026-08-05").toISOString(),
    category: byCategory("hosen"),
    like_count: 6,
    liked_by_me: false,
    review_count: 0,
    average_rating: null,
  },
  {
    id: "demo-4",
    category_id: "cat-pullis",
    title: "Zickzack-Pulli Mint",
    description: "Handgestrickt, mit süßem Streifenmuster.",
    image_path: "/demo/pulli.svg",
    image_width: 600,
    image_height: 750,
    is_gift: false,
    status: "approved",
    uploaded_by: null,
    created_at: new Date("2026-08-01").toISOString(),
    approved_at: new Date("2026-08-01").toISOString(),
    category: byCategory("pullis"),
    like_count: 21,
    liked_by_me: false,
    review_count: 3,
    average_rating: 4.7,
  },
  {
    id: "demo-5",
    category_id: "cat-sonstiges",
    title: "Mütze mit Bommel",
    description: "Passend zum Zickzack-Pulli, als kleines Set.",
    image_path: "/demo/muetze.svg",
    image_width: 600,
    image_height: 750,
    is_gift: true,
    status: "approved",
    uploaded_by: null,
    created_at: new Date("2026-07-28").toISOString(),
    approved_at: new Date("2026-07-28").toISOString(),
    category: byCategory("sonstiges"),
    like_count: 11,
    liked_by_me: false,
    review_count: 1,
    average_rating: 5,
  },
];

export const demoPendingPhotos: PhotoWithMeta[] = [
  {
    ...demoPhotos[0],
    id: "demo-pending-1",
    title: "Neue Söckchen (Entwurf)",
    status: "pending",
    approved_at: null,
    like_count: 0,
    review_count: 0,
    average_rating: null,
  },
];

export const demoReviewsByPhoto: Record<string, Review[]> = {
  "demo-1": [
    {
      id: "review-1",
      photo_id: "demo-1",
      user_id: "demo-user-1",
      rating: 5,
      comment: "Die Farbe ist einfach zauberhaft!",
      created_at: new Date("2026-08-11").toISOString(),
      reviewer_label: "Oma Erika",
    },
    {
      id: "review-2",
      photo_id: "demo-1",
      user_id: "demo-user-2",
      rating: 5,
      comment: "Perfekt für den Herbst.",
      created_at: new Date("2026-08-12").toISOString(),
      reviewer_label: "Tante Miriam",
    },
  ],
};

export const demoBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "wie-alles-begann",
    title: "Wie alles begann",
    content:
      "Vor zwei Jahren habe ich meine erste Babyjacke genäht – für meine Nichte.\n\nSeitdem lässt mich das Nähen nicht mehr los, und aus einem kleinen Hobby ist eine richtige Leidenschaft geworden.",
    cover_image_path: "/demo/jacke.svg",
    status: "approved",
    author_name: "Samantha",
    created_at: new Date("2026-07-20").toISOString(),
    published_at: new Date("2026-07-20").toISOString(),
  },
];

export const demoPendingBlogPosts: BlogPost[] = [
  {
    id: "blog-pending-1",
    slug: "neues-projekt-entwurf",
    title: "Neues Projekt (Entwurf)",
    content: "Noch in Arbeit …",
    cover_image_path: null,
    status: "pending",
    author_name: "Samantha",
    created_at: new Date("2026-08-13").toISOString(),
    published_at: null,
  },
];

export const demoComments: Record<string, BlogComment[]> = {
  "blog-1": [
    {
      id: "comment-1",
      blog_post_id: "blog-1",
      name: "Julia",
      comment: "So schön, wie sich das entwickelt hat! Die Jäckchen sind toll.",
      created_at: new Date("2026-07-21").toISOString(),
    },
  ],
};

export const demoContactMessages: ContactMessage[] = [
  {
    id: "msg-1",
    name: "Familie Huber",
    email: "huber@beispiel.de",
    message: "Hallo! Könntet ihr eine Latzhose in Größe 74 nähen? Liebe Grüße",
    read: false,
    email_sent: true,
    created_at: new Date("2026-08-13").toISOString(),
  },
];

export const demoReviewerEmails = ["simon.zehetleitner@gmail.com", "samantha.zehetleitner@gmail.com"];
