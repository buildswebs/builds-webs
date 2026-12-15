"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { estimateReadingTimeFromChars, slugifyText } from "@/lib/blogUtils";

export interface BlogListPost {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  featured?: boolean;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  category?: string;
  categorySlug?: string;
  author?: string;
  wordCount?: number;
}

interface Props {
  posts: BlogListPost[];
  categories: { title: string; slug: string }[];
  activeCategorySlug?: string;
}

export default function BlogFilterGrid({ posts, categories, activeCategorySlug }: Props) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(activeCategorySlug || "all");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catSlug = post.categorySlug || (post.category ? slugifyText(post.category) : "");
      const matchesCat = selectedCategory === "all" || catSlug === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(q)) ||
        (post.category && post.category.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, query, selectedCategory]);

  return (
    <div>
      {/* Search + Category Filters */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "32px",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            style={{
              padding: "8px 16px",
              borderRadius: "99px",
              border: "1px solid var(--border)",
              backgroundColor: selectedCategory === "all" ? "var(--primary)" : "var(--card)",
              color: selectedCategory === "all" ? "#ffffff" : "var(--foreground)",
              fontSize: "13.5px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            All Articles
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              style={{
                padding: "8px 16px",
                borderRadius: "99px",
                border: "1px solid var(--border)",
                backgroundColor: selectedCategory === cat.slug ? "var(--primary)" : "var(--card)",
                color: selectedCategory === cat.slug ? "#ffffff" : "var(--foreground)",
                fontSize: "13.5px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides (e.g. website cost, SEO)..."
          aria-label="Search blog articles"
          style={{
            minWidth: "260px",
            flex: "0 1 320px",
            padding: "10px 16px",
            borderRadius: "8px",
            border: "1px solid var(--border)",
            backgroundColor: "var(--card)",
            color: "var(--foreground)",
            fontSize: "14px",
          }}
        />
      </div>

      {/* Articles Grid */}
      {filteredPosts.length === 0 ? (
        <div
          style={{
            padding: "36px",
            borderRadius: "12px",
            border: "1px dashed var(--border)",
            backgroundColor: "var(--card)",
          }}
        >
          <p style={{ color: "var(--foreground)", fontWeight: 600, marginBottom: "6px" }}>
            No matching articles found
          </p>
          <p style={{ color: "var(--muted-foreground)", fontSize: "14.5px" }}>
            Try clearing your search filter or selecting another category.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "28px",
          }}
        >
          {filteredPosts.map((post) => {
            const readMins = estimateReadingTimeFromChars(post.wordCount);
            return (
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
                }}
                className="item"
              >
                {post.imageUrl && (
                  <Link
                    href={`/blog/${post.slug}`}
                    style={{
                      display: "block",
                      position: "relative",
                      height: "210px",
                      width: "100%",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <Image
                      src={post.imageUrl}
                      alt={post.imageAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      style={{ objectFit: "cover" }}
                    />
                  </Link>
                )}

                <div style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      color: "var(--primary)",
                      marginBottom: "10px",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {post.featured && (
                      <span
                        style={{
                          backgroundColor: "var(--muted)",
                          padding: "2px 8px",
                          borderRadius: "4px",
                        }}
                      >
                        Featured
                      </span>
                    )}
                    {post.category && <span>{post.category}</span>}
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt} style={{ color: "var(--muted-foreground)", fontWeight: 500 }}>
                        ·{" "}
                        {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    )}
                    <span style={{ color: "var(--muted-foreground)", fontWeight: 500 }}>
                      · {readMins} min read
                    </span>
                  </div>

                  <h2 style={{ marginBottom: "10px", fontSize: "20px", lineHeight: 1.35, fontWeight: 700 }}>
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
                        marginBottom: "18px",
                      }}
                    >
                      {post.excerpt}
                    </p>
                  )}

                  <div style={{ marginTop: "auto", paddingTop: "14px", borderTop: "1px solid var(--border)" }}>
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
                      <span>Read {post.title}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Crawlable Category Archive Links */}
      {categories.length > 0 && (
        <nav aria-label="Blog Categories" style={{ marginTop: "48px", paddingTop: "24px", borderTop: "1px solid var(--border)" }}>
          <p style={{ fontSize: "13.5px", fontWeight: 700, color: "var(--foreground)", marginBottom: "12px" }}>
            Browse by Topic:
          </p>
          <ul className="tags">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link href={`/blog/category/${cat.slug}`}>{cat.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
