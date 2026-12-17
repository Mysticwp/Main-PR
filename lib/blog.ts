import { siteUrl } from "@/lib/site-data";

export type BlogPost = {
  title: string;
  slug: string;
  href: string;
  date: string;
  excerpt: string;
  image?: string;
};

type WpPost = {
  date: string;
  slug: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url?: string }>;
  };
};

const fallbackPosts: BlogPost[] = [
  {
    title: "The Zero-Click Search Survival Guide: How PR Keeps UAE Brands Visible",
    slug: "zero-click-search-pr-uae",
    href: "https://mysticpr.com/zero-click-search-pr-uae/",
    date: "2026-10-26",
    excerpt:
      "How PR teams keep UAE brands discoverable when search answers appear without a click.",
    image: "/remote/2026/10/Blog-post-2.webp"
  },
  {
    title: "Bilingual PR for UAE E-Commerce & B2B: How to Win Citations in Arabic and English",
    slug: "bilingual-pr-uae-ai-citations-arabic-english",
    href: "https://mysticpr.com/bilingual-pr-uae-ai-citations-arabic-english/",
    date: "2026-10-15",
    excerpt:
      "Practical bilingual storytelling that earns citations across Arabic and English discovery surfaces in the UAE.",
    image: "/remote/2026/10/Blog-post-1-1.webp"
  },
  {
    title: "Crisis Management Playbook for UAE Businesses: A Step-by-Step Response",
    slug: "crisis-management-playbook-uae-businesses",
    href: "https://mysticpr.com/crisis-management-playbook-uae-businesses/",
    date: "2026-09-28",
    excerpt:
      "A clear response framework for UAE businesses when reputation pressure hits and speed matters.",
    image: "/remote/2026/09/Crisis-Management-Playbook.webp"
  }
];

function stripHtml(value: string) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "’")
    .replace(/&#8211;/g, "–")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}

function localizeWpImage(url?: string) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url, siteUrl);
    if (!parsed.pathname.includes("/wp-content/uploads/")) return url;
    return `/remote/${parsed.pathname.replace(/^\/wp-content\/uploads\//, "")}`;
  } catch {
    return url;
  }
}

function withFallbackImage(post: BlogPost): BlogPost {
  if (post.image) return post;
  const match = fallbackPosts.find((item) => item.slug === post.slug);
  return match?.image ? { ...post, image: match.image } : post;
}

export async function getLatestPosts(limit = 3): Promise<BlogPost[]> {
  const localFallback = fallbackPosts.slice(0, limit).map((post) => ({
    ...post,
    date: formatDate(post.date)
  }));

  try {
    const response = await fetch(
      `${siteUrl}/wp-json/wp/v2/posts?per_page=${limit}&_embed=1`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      return localFallback;
    }

    const posts = (await response.json()) as WpPost[];

    return posts.map((post) =>
      withFallbackImage({
        title: stripHtml(post.title.rendered),
        slug: post.slug,
        href: post.link,
        date: formatDate(post.date),
        excerpt: stripHtml(post.excerpt.rendered).slice(0, 160),
        image: localizeWpImage(post._embedded?.["wp:featuredmedia"]?.[0]?.source_url)
      })
    );
  } catch {
    return localFallback;
  }
}
