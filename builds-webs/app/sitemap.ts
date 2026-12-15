import type { MetadataRoute } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { CATEGORIES_QUERY, POST_SLUGS_QUERY } from "@/sanity/lib/queries";
import { slugifyText } from "@/lib/blogUtils";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.buildswebs.com";
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1.0 },

    // Services
    { url: `${base}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/local-seo`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/google-business-profile`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/google-ads`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/meta-ads`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/whatsapp-automation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/ai-automation`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/website-design`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/ecommerce-development`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/mobile-app-development`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/services/custom-software`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },

    // About Pages
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about/who-we-are`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about/mission`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about/vision`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about/team`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about/articles`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },

    // Conversion & Contact Pages
    { url: `${base}/projects`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/our-projects`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/contact-us`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/free-audit`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },

    // Blog & Legal
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  try {
    const [posts, categories] = await Promise.all([
      sanityFetch<{ slug: string; publishedAt?: string; updatedAt?: string }[]>({
        query: POST_SLUGS_QUERY,
        revalidate: 60,
      }),
      sanityFetch<{ title: string; slug?: string }[]>({
        query: CATEGORIES_QUERY,
        revalidate: 60,
      }),
    ]);

    const categoryRoutes: MetadataRoute.Sitemap = categories.map((c) => ({
      url: `${base}/blog/category/${c.slug || slugifyText(c.title)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
      url: `${base}/blog/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : p.publishedAt ? new Date(p.publishedAt) : now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...categoryRoutes, ...postRoutes];
  } catch (err) {
    console.error("Error fetching blog posts for sitemap:", err);
    return staticRoutes;
  }
}
