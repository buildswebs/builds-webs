import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuditCta from "@/components/AuditCta";
import BlogFilterGrid, { type BlogListPost } from "@/components/BlogFilterGrid";
import { sanityFetch } from "@/sanity/lib/client";
import { CATEGORIES_QUERY, POSTS_QUERY } from "@/sanity/lib/queries";
import { urlForImage, type SanityImageSource } from "@/sanity/lib/image";
import { slugifyText } from "@/lib/blogUtils";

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
  description?: string;
}

export async function generateStaticParams() {
  try {
    const categories = await sanityFetch<RawCategory[]>({
      query: CATEGORIES_QUERY,
      revalidate: 60,
    });
    return categories.map((c) => ({
      category: c.slug || slugifyText(c.title),
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categories = await sanityFetch<RawCategory[]>({
    query: CATEGORIES_QUERY,
    revalidate: 60,
  }).catch(() => [] as RawCategory[]);

  const matched = categories.find(
    (c) => (c.slug || slugifyText(c.title)) === category
  );
  const label = matched?.title || category.replace(/-/g, " ");

  return {
    title: `${label} Guides & Articles`,
    description:
      matched?.description ||
      `Practical ${label} guides, pricing breakdowns, and growth strategies for Indian businesses from BuildsWebs.`,
    alternates: {
      canonical: `https://www.buildswebs.com/blog/category/${category}`,
    },
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const [rawPosts, rawCategories] = await Promise.all([
    sanityFetch<RawPost[]>({ query: POSTS_QUERY, revalidate: 60 }).catch(() => [] as RawPost[]),
    sanityFetch<RawCategory[]>({ query: CATEGORIES_QUERY, revalidate: 60 }).catch(() => [] as RawCategory[]),
  ]);

  const categories = rawCategories.map((c) => ({
    title: c.title,
    slug: c.slug || slugifyText(c.title),
    description: c.description,
  }));

  const matchedCat = categories.find((c) => c.slug === category);
  const categoryTitle = matchedCat?.title || category.replace(/-/g, " ");

  const posts: BlogListPost[] = rawPosts.map((p) => ({
    _id: p._id,
    title: p.title,
    slug: p.slug,
    publishedAt: p.publishedAt,
    featured: p.featured,
    excerpt: p.excerpt,
    imageUrl: urlForImage(p.mainImage)?.width(600).height(380).url(),
    imageAlt: p.mainImage?.alt || p.title,
    category: p.category,
    categorySlug: p.categorySlug || (p.category ? slugifyText(p.category) : undefined),
    author: p.author,
    wordCount: p.wordCount,
  }));

  return (
    <main className="sp">
      <div className="sp-hero">
        <div className="wrap">
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: categoryTitle },
            ]}
          />
          <p className="kicker">Topic Archive</p>
          <h1 style={{ textTransform: "capitalize" }}>{categoryTitle} Articles</h1>
          <p className="lead">
            {matchedCat?.description ||
              `Actionable guides and pricing insights on ${categoryTitle} for Indian businesses.`}
          </p>
          <div style={{ marginTop: "16px" }}>
            <Link href="/blog" className="btn alt">
              ← View all blog topics
            </Link>
          </div>
        </div>
      </div>

      <section>
        <div className="wrap">
          <Suspense fallback={null}>
            <BlogFilterGrid
              posts={posts}
              categories={categories.map((c) => ({ title: c.title, slug: c.slug }))}
              activeCategorySlug={category}
            />
          </Suspense>
        </div>
      </section>

      <AuditCta />
    </main>
  );
}
