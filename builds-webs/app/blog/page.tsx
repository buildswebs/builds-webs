import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import AuditCta from "@/components/AuditCta";
import { sanityFetch } from "@/sanity/lib/client";
import { POSTS_QUERY } from "@/sanity/lib/queries";
import { urlForImage, type SanityImageSource } from "@/sanity/lib/image";

export const metadata: Metadata = {
  title: "Blog | Practical SEO & Web Growth Advice | BuildsWebs",
  description:
    "Practical advice on local SEO, Google Business Profile, Google Ads, and digital growth engineering for businesses in India – from the BuildsWebs team.",
  alternates: { canonical: "https://www.buildswebs.com/blog" },
};

export const revalidate = 60;

interface Post {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  mainImage?: SanityImageSource & { alt?: string };
  category?: string;
  author?: string;
}

export default async function BlogPage() {
  let posts: Post[] = [];

  try {
    posts = await sanityFetch<Post[]>({
      query: POSTS_QUERY,
      revalidate: 60,
    });
  } catch (error) {
    console.error("Error fetching posts from Sanity:", error);
    posts = [];
  }

  return (
    <main className="sp">
      {/* ── Blog Hero ── */}
      <div className="sp-hero">
        <div className="wrap">
          <Breadcrumb
            crumbs={[
              { label: "Home", href: "/" },
              { label: "Blog" },
            ]}
          />
          <p className="kicker">Growth Guides &amp; Industry Insights</p>
          <h1>Practical Advice on Growing Your Local Business Online</h1>
          <p className="lead">
            Actionable playbooks on local SEO, Google Business Profile, Google Ads,
            website conversions, and custom software systems for ambitious businesses
            across India.
          </p>
        </div>
      </div>

      {/* ── Articles Grid ── */}
      <section>
        <div className="wrap">
          {posts.length === 0 ? (
            <div
              style={{
                padding: "48px 36px",
                borderRadius: "12px",
                border: "1px dashed var(--border)",
                backgroundColor: "var(--card)",
                maxWidth: "640px",
                margin: "20px 0",
              }}
            >
              <h2 style={{ fontSize: "22px", marginBottom: "12px", color: "var(--foreground)" }}>
                No articles published yet
              </h2>
              <p style={{ color: "var(--muted-foreground)", fontSize: "15px", lineHeight: "1.65", marginBottom: "24px" }}>
                Articles published in your Sanity Studio will appear here automatically with full search indexing.
              </p>
              <Link
                href="/studio"
                className="btn"
                style={{ fontSize: "14px", padding: "10px 20px" }}
              >
                <span>Open Sanity Studio</span>
                <span aria-hidden="true" style={{ marginLeft: "6px" }}>→</span>
              </Link>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: "28px",
              }}
            >
              {posts.map((post) => (
                <article
                  key={post._id}
                  style={{
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    backgroundColor: "var(--card)",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.04)",
                    transition: "transform 0.25s ease, border-color 0.2s ease, box-shadow 0.25s ease",
                  }}
                  className="item"
                >
                  {(() => {
                    const imgUrl = urlForImage(post.mainImage)?.width(600).height(380).url();
                    if (!imgUrl) return null;
                    return (
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          display: "block",
                          position: "relative",
                          height: "220px",
                          width: "100%",
                          borderBottom: "1px solid var(--border)",
                        }}
                      >
                        <Image
                          src={imgUrl}
                          alt={post.mainImage?.alt || post.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          style={{ objectFit: "cover" }}
                        />
                      </Link>
                    );
                  })()}

                  <div style={{ padding: "26px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        fontSize: "12.5px",
                        fontWeight: 700,
                        color: "var(--primary)",
                        marginBottom: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {post.category && <span>{post.category}</span>}
                      {post.category && post.publishedAt && <span>·</span>}
                      {post.publishedAt && (
                        <time dateTime={post.publishedAt} style={{ color: "var(--muted-foreground)" }}>
                          {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </time>
                      )}
                    </div>

                    <h2 style={{ marginBottom: "12px", fontSize: "20px", lineHeight: 1.35, fontWeight: 700 }}>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{ color: "var(--foreground)", textDecoration: "none" }}
                      >
                        {post.title}
                      </Link>
                    </h2>

                    {post.excerpt && (
                      <p
                        style={{
                          color: "var(--muted-foreground)",
                          fontSize: "14.5px",
                          lineHeight: "1.65",
                          flex: 1,
                          marginBottom: "20px",
                        }}
                      >
                        {post.excerpt}
                      </p>
                    )}

                    <div style={{ marginTop: "auto", paddingTop: "16px", borderTop: "1px solid var(--border)" }}>
                      <Link
                        href={`/blog/${post.slug}`}
                        style={{
                          color: "var(--primary)",
                          fontSize: "14px",
                          fontWeight: 700,
                          textDecoration: "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                        }}
                      >
                        <span>Read article</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <AuditCta />
    </main>
  );
}
