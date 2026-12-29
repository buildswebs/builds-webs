import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { PortableTextBlock } from "next-sanity";
import Breadcrumb from "@/components/Breadcrumb";
import AuditCta from "@/components/AuditCta";
import CustomPortableText from "@/components/CustomPortableText";
import BlogAnalytics from "@/components/BlogAnalytics";
import { sanityFetch } from "@/sanity/lib/client";
import { POST_QUERY, POST_SLUGS_QUERY, RELATED_POSTS_QUERY } from "@/sanity/lib/queries";
import { urlForImage, type SanityImageSource } from "@/sanity/lib/image";
import {
  estimateReadingTimeFromBlocks,
  extractTocHeadings,
  inferServiceFromCategory,
  normalizeHeadingBlocks,
  SERVICE_METADATA_MAP,
  slugifyText,
} from "@/lib/blogUtils";

interface Props {
  params: Promise<{ slug: string }>;
}

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  updatedAt?: string;
  excerpt?: string;
  mainImage?: SanityImageSource & { alt?: string };
  body?: PortableTextBlock[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  primaryKeyword?: string;
  canonicalUrl?: string;
  relatedServices?: string[];
  ctaHeading?: string;
  ctaBody?: string;
  references?: { title?: string; url?: string; publisher?: string }[];
  tags?: string[];
  category?: string;
  categorySlug?: string;
  author?: {
    name?: string;
    image?: SanityImageSource;
  };
}

interface RelatedPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  category?: string;
}

export const revalidate = 60;

export async function generateStaticParams() {
  try {
    const posts = await sanityFetch<{ slug: string }[]>({
      query: POST_SLUGS_QUERY,
      revalidate: 60,
    });
    return posts.map((post: { slug: string }) => ({ slug: post.slug }));
  } catch (err) {
    console.error("Error generating static params for blog:", err);
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<BlogPost | null>({
    query: POST_QUERY,
    params: { slug },
  });

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const rawTitle = post.seoTitle || post.title;
  const metaTitle = rawTitle.replace(/\s*[|\-–]\s*BuildsWebs\s*$/i, "").trim();
  const metaDescription =
    post.seoDescription ||
    post.excerpt ||
    `Read ${post.title} on BuildsWebs blog.`;
  const keywords =
    post.seoKeywords && post.seoKeywords.length > 0
      ? post.seoKeywords
      : undefined;
  const canonical = post.canonicalUrl || `https://www.buildswebs.com/blog/${slug}`;

  const ogImageUrl = urlForImage(post.mainImage)?.width(1200).height(630).url();
  const ogImages = ogImageUrl
    ? [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: post.mainImage?.alt || metaTitle,
        },
      ]
    : undefined;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${metaTitle} | BuildsWebs`,
      description: metaDescription,
      url: canonical,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      images: ogImages,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await sanityFetch<BlogPost | null>({ query: POST_QUERY, params: { slug } });

  if (!post) {
    notFound();
  }

  const relatedPosts = await sanityFetch<RelatedPost[]>({
    query: RELATED_POSTS_QUERY,
    params: { slug, category: post.category || "" },
  }).catch(() => [] as RelatedPost[]);

  const headline = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt;
  const canonical = post.canonicalUrl || `https://www.buildswebs.com/blog/${slug}`;
  const postImageUrl = urlForImage(post.mainImage)?.width(1200).height(700).url();
  const normalizedBody = normalizeHeadingBlocks(post.body);
  const readingMins = estimateReadingTimeFromBlocks(normalizedBody);
  const tocHeadings = extractTocHeadings(normalizedBody);
  const categorySlug =
    post.categorySlug || (post.category ? slugifyText(post.category) : undefined);

  const primaryServicePath =
    post.relatedServices && post.relatedServices.length > 0
      ? post.relatedServices[0]
      : inferServiceFromCategory(post.category);
  const serviceInfo =
    SERVICE_METADATA_MAP[primaryServicePath] ||
    SERVICE_METADATA_MAP["/services/website-design"];

  const relatedServicePaths =
    post.relatedServices && post.relatedServices.length > 0
      ? post.relatedServices
      : [primaryServicePath, "/free-audit"];

  return (
    <article className="sp">
      <BlogAnalytics slug={slug} category={post.category} />

      {/* Schema.org BlogPosting + BreadcrumbList */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                headline,
                description,
                keywords: post.seoKeywords?.join(", "),
                datePublished: post.publishedAt,
                dateModified: post.updatedAt || post.publishedAt,
                mainEntityOfPage: {
                  "@type": "WebPage",
                  "@id": canonical,
                },
                url: canonical,
                image: postImageUrl || "https://www.buildswebs.com/logo.png",
                author: {
                  "@type": "Person",
                  name: post.author?.name || "BuildsWebs Team",
                },
                publisher: {
                  "@type": "Organization",
                  "@id": "https://www.buildswebs.com/#organization",
                  name: "BuildsWebs",
                  url: "https://www.buildswebs.com",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://www.buildswebs.com/logo.png",
                  },
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: "https://www.buildswebs.com/",
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blog",
                    item: "https://www.buildswebs.com/blog",
                  },
                  ...(post.category && categorySlug
                    ? [
                        {
                          "@type": "ListItem",
                          position: 3,
                          name: post.category,
                          item: `https://www.buildswebs.com/blog/category/${categorySlug}`,
                        },
                        {
                          "@type": "ListItem",
                          position: 4,
                          name: post.title,
                          item: canonical,
                        },
                      ]
                    : [
                        {
                          "@type": "ListItem",
                          position: 3,
                          name: post.title,
                          item: canonical,
                        },
                      ]),
                ],
              },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />

      <div className="sp-hero">
        <div className="wrap" style={{ maxWidth: "820px" }}>
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              ...(post.category && categorySlug
                ? [{ label: post.category, href: `/blog/category/${categorySlug}` }]
                : []),
              { label: post.title },
            ]}
          />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              fontSize: "13.5px",
              fontWeight: 700,
              color: "var(--primary)",
              marginBottom: "14px",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            {post.category && categorySlug && (
              <Link href={`/blog/category/${categorySlug}`} style={{ color: "var(--primary)", textDecoration: "none" }}>
                {post.category}
              </Link>
            )}
            {post.category && post.publishedAt && <span>·</span>}
            {post.publishedAt && (
              <time dateTime={post.publishedAt} style={{ color: "var(--muted-foreground)", fontWeight: 500 }}>
                {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            )}
            <span style={{ color: "var(--muted-foreground)", fontWeight: 500 }}>
              · {readingMins} min read
            </span>
          </div>
          <h1>{post.title}</h1>
          {post.excerpt && <p className="lead">{post.excerpt}</p>}

          <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "16px", fontSize: "14.5px", color: "var(--muted-foreground)" }}>
            {post.author?.name && (
              <span>
                Written by <strong style={{ color: "var(--foreground)" }}>{post.author.name}</strong>
              </span>
            )}
            {post.updatedAt && (
              <span>
                Updated{" "}
                <time dateTime={post.updatedAt}>
                  {new Date(post.updatedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
              </span>
            )}
          </div>
        </div>
      </div>

      <section style={{ borderTop: "none", padding: "48px 0 64px" }}>
        <div className="wrap" style={{ maxWidth: "820px" }}>
          {postImageUrl && (
            <div style={{ position: "relative", width: "100%", height: "420px", marginBottom: "36px", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--line)" }}>
              <Image
                src={postImageUrl}
                alt={post.mainImage?.alt || post.title}
                fill
                priority
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          {/* Table of Contents for longer articles (3+ H2s) */}
          {tocHeadings.length >= 3 && (
            <nav
              aria-label="Table of Contents"
              style={{
                backgroundColor: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                padding: "20px 24px",
                marginBottom: "36px",
              }}
            >
              <p style={{ fontSize: "14px", fontWeight: 700, color: "var(--foreground)", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                In this guide
              </p>
              <ol style={{ margin: "0 0 0 20px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {tocHeadings.map((h) => (
                  <li key={h.id} style={{ fontSize: "15px", color: "var(--foreground)" }}>
                    <a href={`#${h.id}`} style={{ color: "var(--primary)", textDecoration: "none", fontWeight: 500 }}>
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {normalizedBody.length > 0 && (
            <div className="post-body">
              <CustomPortableText value={normalizedBody} />
            </div>
          )}

          {/* Credible References & Sources */}
          {post.references && post.references.length > 0 && (
            <section
              aria-label="References and Sources"
              style={{
                marginTop: "40px",
                padding: "24px",
                backgroundColor: "var(--muted)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
              }}
            >
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "var(--foreground)", marginBottom: "12px" }}>
                References &amp; Sources
              </h2>
              <ol style={{ margin: "0 0 0 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {post.references.map((ref, idx) => (
                  <li key={idx} style={{ fontSize: "14.5px", color: "var(--foreground)", lineHeight: 1.5 }}>
                    {ref.url ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--primary)", textDecoration: "underline", fontWeight: 600 }}
                      >
                        {ref.title || ref.url}
                      </a>
                    ) : (
                      <span>{ref.title}</span>
                    )}
                    {ref.publisher && (
                      <span style={{ color: "var(--muted-foreground)" }}> — {ref.publisher}</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Related Service Links */}
          <div style={{ marginTop: "48px", paddingTop: "28px", borderTop: "1px solid var(--border)" }}>
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--foreground)", marginBottom: "14px" }}>
              Related BuildsWebs Services
            </h2>
            <ul className="tags">
              {relatedServicePaths.map((path) => {
                const info = SERVICE_METADATA_MAP[path];
                return (
                  <li key={path}>
                    <Link href={path}>
                      {info ? info.label : path === "/free-audit" ? "Request a Free Digital Audit" : path}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div style={{ marginTop: "40px", paddingTop: "28px", borderTop: "1px solid var(--border)" }}>
              <h2 style={{ fontSize: "20px", fontWeight: 700, color: "var(--foreground)", marginBottom: "16px" }}>
                Related Articles
              </h2>
              <div className="list">
                {relatedPosts.map((rp) => (
                  <div className="item" key={rp._id}>
                    <h3 style={{ fontSize: "17px", marginBottom: "6px" }}>
                      <Link href={`/blog/${rp.slug}`}>{rp.title}</Link>
                    </h3>
                    {rp.excerpt && (
                      <p style={{ fontSize: "14px", color: "var(--muted-foreground)" }}>{rp.excerpt}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <AuditCta
        heading={post.ctaHeading || serviceInfo.ctaHeading}
        body={post.ctaBody || serviceInfo.ctaBody}
      />
    </article>
  );
}
