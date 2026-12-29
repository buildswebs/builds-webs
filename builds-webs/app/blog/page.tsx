import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import GrowbizPageTitle from "@/components/GrowbizPageTitle";
import AuditCta from "@/components/AuditCta";
import BlogFilterGrid, { type BlogListPost } from "@/components/BlogFilterGrid";
import { sanityFetch } from "@/sanity/lib/client";
import { CATEGORIES_QUERY, POSTS_QUERY } from "@/sanity/lib/queries";
import { urlForImage, type SanityImageSource } from "@/sanity/lib/image";
import { slugifyText } from "@/lib/blogUtils";

export const metadata: Metadata = {
  title: "Blog | Practical SEO & Web Growth Advice",
  description:
    "Practical advice on local SEO, Google Business Profile, Google Ads, website pricing, and digital growth for businesses in India – from BuildsWebs.",
  alternates: { canonical: "https://www.buildswebs.com/blog" },
};

export const revalidate = 60;

interface RawPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  featured?: boolean;
  excerpt?: string;
  mainImage?: SanityImageSource & { alt?: string };
  category?: string;
  categorySlug?: string;
  author?: string;
  wordCount?: number;
}

interface RawCategory {
  _id: string;
  title: string;
  slug?: string;
}

export default async function BlogPage() {
  let rawPosts: RawPost[] = [];
  let rawCategories: RawCategory[] = [];

  try {
    [rawPosts, rawCategories] = await Promise.all([
      sanityFetch<RawPost[]>({ query: POSTS_QUERY, revalidate: 60 }),
      sanityFetch<RawCategory[]>({ query: CATEGORIES_QUERY, revalidate: 60 }),
    ]);
  } catch (error) {
    console.error("Error fetching posts from Sanity:", error);
  }

  const posts: BlogListPost[] = rawPosts.map((p) => ({
    _id: p._id,
    title: p.title,
    slug: p.slug,
    publishedAt: p.publishedAt,
    featured: p.featured,
    excerpt: p.excerpt,
    imageUrl: urlForImage(p.mainImage)?.width(800).height(460).url(),
    imageAlt: p.mainImage?.alt || p.title,
    category: p.category,
    categorySlug: p.categorySlug || (p.category ? slugifyText(p.category) : undefined),
    author: p.author,
    wordCount: p.wordCount,
  }));

  const categories = rawCategories.map((c) => ({
    title: c.title,
    slug: c.slug || slugifyText(c.title),
  }));

  return (
    <>
      <GrowbizPageTitle
        title="Blog"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
      />

      <section className="pt-120 pb-90">
        <div className="container">
          {posts.length === 0 ? (
            <div
              style={{
                padding: "48px 36px",
                borderRadius: "6px",
                border: "1px dashed #e0dfec",
                backgroundColor: "#fafafa",
                maxWidth: "680px",
                margin: "0 auto",
                textAlign: "center",
              }}
            >
              <h2 style={{ fontSize: "24px", marginBottom: "12px", color: "#040021" }}>
                No articles published yet
              </h2>
              <p style={{ color: "#8f98a8", fontSize: "15px", lineHeight: "1.65", marginBottom: "24px" }}>
                Articles published in your Sanity Studio will appear here automatically with full search indexing.
              </p>
              <Link href="/studio" className="grb-btn">
                Open Sanity Studio
                <i className="fas fa-arrow-right" />
              </Link>
            </div>
          ) : (
            <Suspense fallback={null}>
              <BlogFilterGrid posts={posts} categories={categories} />
            </Suspense>
          )}
        </div>
      </section>

      <AuditCta />
    </>
  );
}
